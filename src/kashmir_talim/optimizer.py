"""CIELAB perceptual palette extraction and Exact Row-DP Potts carpet optimizer."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Literal

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

from kashmir_talim.palette import ColorKey, build_palette_from_rgb, delta_e_cie2000, rgb_to_lab

ResampleMode = Literal["crisp", "area"]


@dataclass(frozen=True)
class ReconstructionMetrics:
    """Visual fidelity metrics comparing quantized knot raster to downsampled target image."""

    mean_delta_e2000: float
    p95_delta_e2000: float
    max_delta_e2000: float
    rmse_rgb: float
    psnr_db: float
    ssim: float


@dataclass
class OptimizationResult:
    """Output of converting a source RGB image into an optimized (H, W) knot matrix."""

    knot_matrix: np.ndarray  # int32 (H, W) indices into palette
    palette: ColorKey
    target_rgb: np.ndarray  # uint8 (H, W, 3) area-resampled reference at knot resolution
    reconstructed_rgb: np.ndarray  # uint8 (H, W, 3) woven color matrix
    delta_e_map: np.ndarray  # float64 (H, W) per-knot CIEDE2000 error
    metrics: ReconstructionMetrics
    lambda_transition: float


def resample_image_to_knots(
    image_rgb: np.ndarray,
    width_knots: int,
    height_knots: int,
    resample_mode: ResampleMode = "crisp",
) -> np.ndarray:
    """Resample an arbitrary RGB image to (height_knots, width_knots).

    'crisp' uses nearest sampling to prevent anti-aliased gray halos on typography,
    emblems, maps, and fractals; 'area' uses BOX/LANCZOS for smooth photos.
    """
    arr = np.asarray(image_rgb)
    if arr.ndim == 2:
        arr = np.stack([arr, arr, arr], axis=-1)
    if arr.shape[-1] == 4:
        # Composite RGBA onto warm ivory background
        alpha = arr[..., 3:4].astype(np.float64) / 255.0
        bg = np.array([244.0, 239.0, 230.0])
        arr = np.clip(arr[..., :3] * alpha + bg * (1.0 - alpha), 0, 255).astype(np.uint8)
    elif arr.dtype != np.uint8:
        arr = np.clip(arr, 0, 255).astype(np.uint8)

    pil_img = Image.fromarray(arr, mode="RGB")
    src_h, src_w = arr.shape[:2]
    if resample_mode == "crisp" and (src_w > width_knots or src_h > height_knots):
        resample = Image.Resampling.NEAREST
    elif src_w > width_knots * 2 or src_h > height_knots * 2:
        resample = Image.Resampling.BOX
    else:
        resample = Image.Resampling.LANCZOS
    resized = pil_img.resize((width_knots, height_knots), resample=resample)
    return np.asarray(resized, dtype=np.uint8)


def extract_palette_kmeans_lab(
    target_rgb: np.ndarray,
    num_colors: int,
    max_iters: int = 25,
) -> ColorKey:
    """Extract a perceptually distinct K-color palette via salience-weighted CIELAB clustering.

    Uses deterministic chroma-salient farthest-point seeding with anti-halo filtering so
    vivid small accents (e.g., red stripes or green leaves) are preserved alongside large regions.
    """
    flat_rgb = target_rgb.reshape(-1, 3)
    unique_rgb, counts = np.unique(flat_rgb, axis=0, return_counts=True)
    if len(unique_rgb) <= num_colors:
        return build_palette_from_rgb(unique_rgb)

    unique_lab = rgb_to_lab(unique_rgb.astype(np.float64) / 255.0)
    chroma = np.hypot(unique_lab[:, 1], unique_lab[:, 2])
    weights = np.sqrt(counts.astype(np.float64)) * (1.0 + 0.015 * chroma)

    # Suppress 1-pixel JPEG compression halos during seeding when image is large enough
    min_seed_count = max(2, int(0.0002 * len(flat_rgb)))
    seed_mask = counts >= min_seed_count
    if int(np.sum(seed_mask)) < num_colors:
        seed_mask = np.ones_like(seed_mask, dtype=bool)
    seed_weights = np.where(seed_mask, weights, 0.01)

    centers = np.zeros((num_colors, 3), dtype=np.float64)
    centers[0] = unique_lab[int(np.argmax(counts))]
    min_sq_dist = np.sum((unique_lab - centers[0]) ** 2, axis=1)

    for k in range(1, num_colors):
        score = (seed_weights**0.55) * min_sq_dist
        centers[k] = unique_lab[int(np.argmax(score))]
        d_new = np.sum((unique_lab - centers[k]) ** 2, axis=1)
        min_sq_dist = np.minimum(min_sq_dist, d_new)

    for _ in range(max_iters):
        dists = np.sum((unique_lab[:, None, :] - centers[None, :, :]) ** 2, axis=2)
        labels = np.argmin(dists, axis=1)
        new_centers = centers.copy()
        for k in range(num_colors):
            mask = labels == k
            if np.any(mask):
                w_k = weights[mask, None]
                new_centers[k] = np.sum(unique_lab[mask] * w_k, axis=0) / np.sum(w_k)
        if np.max(np.abs(new_centers - centers)) < 1e-3:
            centers = new_centers
            break
        centers = new_centers

    final_dists = np.sum((unique_lab[:, None, :] - centers[None, :, :]) ** 2, axis=2)
    chosen_rgb: list[np.ndarray] = []
    used: set[int] = set()
    for k in range(num_colors):
        for idx in np.argsort(final_dists[:, k]):
            if int(idx) not in used:
                used.add(int(idx))
                chosen_rgb.append(unique_rgb[int(idx)])
                break
    return build_palette_from_rgb(np.array(chosen_rgb, dtype=np.uint8))


def _batch_row_potts_dp(cost: np.ndarray, lam: float) -> np.ndarray:
    """Solve exact 1D Potts DP for all H rows simultaneously.

    cost: shape (H, W, K), per-knot data error.
    lam: non-negative transition penalty for adjacent horizontal color changes.
    Returns: int32 array of shape (H, W) minimizing sum(cost + lam * 1(A[i,j] != A[i,j-1])).
    """
    H, W, K = cost.shape
    if W == 1 or lam <= 0.0:
        return np.argmin(cost, axis=2).astype(np.int32)

    dp = cost[:, 0, :].copy()  # (H, K)
    backptr = np.zeros((H, W, K), dtype=np.int32)
    k_range = np.arange(K, dtype=np.int32)[None, :]

    for j in range(1, W):
        min_idx = np.argmin(dp, axis=1)  # (H,)
        min_val = dp[np.arange(H), min_idx][:, None]  # (H, 1)
        switch_cost = min_val + lam
        stay = dp <= switch_cost
        backptr[:, j, :] = np.where(stay, k_range, min_idx[:, None])
        dp = cost[:, j, :] + np.where(stay, dp, switch_cost)

    result = np.zeros((H, W), dtype=np.int32)
    result[:, W - 1] = np.argmin(dp, axis=1)
    rows = np.arange(H)
    for j in range(W - 1, 0, -1):
        result[:, j - 1] = backptr[rows, j, result[:, j]]
    return result


def compute_ssim(img1: np.ndarray, img2: np.ndarray) -> float:
    """Compute Wang et al. (2004) mean SSIM over luminance channel for uint8 RGB images."""
    a = img1.astype(np.float64)
    b = img2.astype(np.float64)
    if a.ndim == 3:
        # Rec. 601 luma
        a = 0.299 * a[..., 0] + 0.587 * a[..., 1] + 0.114 * a[..., 2]
        b = 0.299 * b[..., 0] + 0.587 * b[..., 1] + 0.114 * b[..., 2]
    H, W = a.shape
    if min(H, W) < 2:
        mse = float(np.mean((a - b) ** 2))
        return 1.0 if mse == 0.0 else float(1.0 / (1.0 + mse / (255.0**2)))

    sigma = min(1.5, min(H, W) / 4.0)
    mu1 = gaussian_filter(a, sigma=sigma, mode="reflect")
    mu2 = gaussian_filter(b, sigma=sigma, mode="reflect")
    mu1_sq = mu1 * mu1
    mu2_sq = mu2 * mu2
    mu1_mu2 = mu1 * mu2

    sigma1_sq = np.maximum(0.0, gaussian_filter(a * a, sigma=sigma, mode="reflect") - mu1_sq)
    sigma2_sq = np.maximum(0.0, gaussian_filter(b * b, sigma=sigma, mode="reflect") - mu2_sq)
    sigma12 = gaussian_filter(a * b, sigma=sigma, mode="reflect") - mu1_mu2

    c1 = (0.01 * 255.0) ** 2
    c2 = (0.03 * 255.0) ** 2
    num = (2.0 * mu1_mu2 + c1) * (2.0 * sigma12 + c2)
    den = (mu1_sq + mu2_sq + c1) * (sigma1_sq + sigma2_sq + c2)
    return float(np.mean(num / den))


def compute_reconstruction_metrics(
    target_rgb: np.ndarray,
    reconstructed_rgb: np.ndarray,
    delta_e_map: np.ndarray,
) -> ReconstructionMetrics:
    """Compute perceptual CIEDE2000 and pixel-space reconstruction metrics."""
    diff = target_rgb.astype(np.float64) - reconstructed_rgb.astype(np.float64)
    mse = float(np.mean(diff**2))
    rmse = float(np.sqrt(mse))
    psnr = 99.0 if mse <= 1e-12 else float(20.0 * np.log10(255.0) - 10.0 * np.log10(mse))
    return ReconstructionMetrics(
        mean_delta_e2000=float(np.mean(delta_e_map)),
        p95_delta_e2000=float(np.percentile(delta_e_map, 95)),
        max_delta_e2000=float(np.max(delta_e_map)),
        rmse_rgb=rmse,
        psnr_db=psnr,
        ssim=compute_ssim(target_rgb, reconstructed_rgb),
    )


def optimize_knot_matrix(
    image_rgb: np.ndarray,
    width_knots: int,
    height_knots: int,
    num_colors: int = 8,
    lambda_transition: float = 35.0,
    vertical_coupling: float = 0.25,
    fixed_palette: ColorKey | None = None,
    resample_mode: ResampleMode = "crisp",
) -> OptimizationResult:
    """Convert an RGB image into a complexity-optimized (H, W) carpet knot matrix.

    Minimizes sum(CIEDE2000(target, palette[A])^2) + lambda_transition * I_transitions
    via exact 1D Row-DP Potts optimization (with optional mild vertical neighbor coupling).
    """
    target_rgb = resample_image_to_knots(
        image_rgb, width_knots, height_knots, resample_mode=resample_mode
    )
    palette = (
        fixed_palette
        if fixed_palette is not None
        else extract_palette_kmeans_lab(target_rgb, num_colors=num_colors)
    )

    target_lab = rgb_to_lab(target_rgb.astype(np.float64) / 255.0)  # (H, W, 3)
    pal_lab = palette.lab_array()  # (K, 3)
    pal_rgb = palette.rgb_array()  # (K, 3)

    # Precompute exact CIEDE2000^2 per (row, col, color)
    de_tensor = delta_e_cie2000(target_lab[:, :, None, :], pal_lab[None, None, :, :])  # (H, W, K)
    cost = de_tensor**2

    knot_matrix = _batch_row_potts_dp(cost, lambda_transition)

    # Optional Gauss-Seidel vertical sweep to reduce isolated horizontal streaks on smooth ramps
    v_pen = float(vertical_coupling) * float(lambda_transition)
    if v_pen > 0.0 and height_knots > 1 and lambda_transition > 0.0:
        H, W, K = cost.shape
        k_ids = np.arange(K, dtype=np.int32)[None, :]
        for _ in range(2):
            for parity in (0, 1):
                rows = np.arange(parity, H, 2)
                if len(rows) == 0:
                    continue
                aug_cost = cost[rows].copy()
                has_up = rows > 0
                if np.any(has_up):
                    up_labels = knot_matrix[rows[has_up] - 1]
                    aug_cost[has_up] += v_pen * (k_ids[None, :, :] != up_labels[:, :, None])
                has_dn = rows < H - 1
                if np.any(has_dn):
                    dn_labels = knot_matrix[rows[has_dn] + 1]
                    aug_cost[has_dn] += v_pen * (k_ids[None, :, :] != dn_labels[:, :, None])
                knot_matrix[rows] = _batch_row_potts_dp(aug_cost, lambda_transition)

    reconstructed_rgb = pal_rgb[knot_matrix]
    rows_idx = np.arange(height_knots)[:, None]
    cols_idx = np.arange(width_knots)[None, :]
    delta_e_map = de_tensor[rows_idx, cols_idx, knot_matrix]
    metrics = compute_reconstruction_metrics(target_rgb, reconstructed_rgb, delta_e_map)

    return OptimizationResult(
        knot_matrix=knot_matrix,
        palette=palette,
        target_rgb=target_rgb,
        reconstructed_rgb=reconstructed_rgb,
        delta_e_map=delta_e_map,
        metrics=metrics,
        lambda_transition=lambda_transition,
    )
