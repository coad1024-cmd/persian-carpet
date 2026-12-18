"""Built-in mathematical, fractal, and Kashmiri heritage test pattern generators."""

from __future__ import annotations

import numpy as np


def generate_mandelbrot_rgb(width: int = 240, height: int = 180, max_iter: int = 64) -> np.ndarray:
    """Generate a high-contrast Mandelbrot fractal RGB image suitable for carpet quantization."""
    x = np.linspace(-2.1, 0.75, width)
    y = np.linspace(-1.15, 1.15, height)
    X, Y = np.meshgrid(x, y)
    C = X + 1j * Y
    Z = np.zeros_like(C)
    iters = np.zeros(C.shape, dtype=np.float64)
    mask = np.ones(C.shape, dtype=bool)

    for k in range(max_iter):
        Z[mask] = Z[mask] * Z[mask] + C[mask]
        escaped = np.abs(Z) > 2.0
        newly_escaped = mask & escaped
        iters[newly_escaped] = k + 1 - np.log2(np.log2(np.abs(Z[newly_escaped]) + 1e-12))
        mask &= ~escaped

    t = np.clip(iters / max_iter, 0.0, 1.0)
    # Deep indigo exterior, saffron/gold boundary, crimson glow, ivory core
    rgb = np.zeros((height, width, 3), dtype=np.uint8)
    inside = mask
    rgb[..., 0] = np.clip(29 + 215 * np.sin(np.pi * t) ** 0.7, 0, 255).astype(np.uint8)
    rgb[..., 1] = np.clip(53 + 175 * (t**1.2), 0, 255).astype(np.uint8)
    rgb[..., 2] = np.clip(102 + 120 * np.cos(1.8 * np.pi * t) ** 2, 0, 255).astype(np.uint8)
    rgb[inside] = np.array([22, 24, 34], dtype=np.uint8)
    return rgb


def generate_kashmiri_medallion_rgb(width: int = 160, height: int = 200) -> np.ndarray:
    """Generate a symmetric mathematical Kashmiri medallion ('Toranj') + corner ('Lachak') + border."""
    y = np.linspace(-1.0, 1.0, height)[:, None]
    x = np.linspace(-1.0, 1.0, width)[None, :]
    ax, ay = np.abs(x), np.abs(y)

    # Color layers (using heritage RGB tones)
    crimson = np.array([166, 38, 38], dtype=np.uint8)
    indigo = np.array([29, 53, 102], dtype=np.uint8)
    cream = np.array([244, 239, 230], dtype=np.uint8)
    gold = np.array([224, 168, 46], dtype=np.uint8)
    emerald = np.array([30, 107, 67], dtype=np.uint8)

    img = np.full((height, width, 3), crimson, dtype=np.uint8)

    # Outer guard + main Hashiyeh border
    outer_border = (ax > 0.76) | (ay > 0.80)
    guard_band = ((ax > 0.72) & (ax <= 0.76)) | ((ay > 0.76) & (ay <= 0.80))
    outer_edge = (ax > 0.94) | (ay > 0.95)
    img[outer_border] = indigo
    # Repeating geometric rosettes inside border
    rosette = outer_border & ((np.sin(24.0 * x) * np.sin(28.0 * y)) > 0.35)
    img[rosette] = gold
    img[guard_band] = cream
    img[outer_edge] = gold

    # Corner spandrels (Lachak) inside inner field
    inner_field = (~outer_border) & (~guard_band)
    spandrel = inner_field & ((ax + ay) > 1.15)
    img[spandrel] = indigo
    spandrel_leaf = spandrel & (np.cos(18.0 * ax) + np.cos(18.0 * ay) > 0.6)
    img[spandrel_leaf] = cream

    # Central lobed medallion (Toranj) using polar harmonic curve r(theta)
    r = np.hypot(x * 1.15, y * 0.95)
    theta = np.arctan2(y, x)
    lobe_radius = 0.42 + 0.06 * np.cos(8.0 * theta) + 0.025 * np.cos(16.0 * theta)
    img[r < lobe_radius] = cream
    img[r < lobe_radius * 0.74] = indigo
    img[r < lobe_radius * 0.46] = gold
    img[r < lobe_radius * 0.22] = emerald
    # Radial star petals inside medallion
    petals = (r < lobe_radius * 0.95) & (r > lobe_radius * 0.24) & (np.abs(np.sin(8.0 * theta)) < 0.16)
    img[petals] = crimson

    return img


def generate_checker_stress_rgb(width: int = 80, height: int = 60, tile_px: int = 1) -> np.ndarray:
    """Generate a synthetic checkerboard + solid-band stress pattern to test C = I/N behavior."""
    yy, xx = np.meshgrid(np.arange(height), np.arange(width), indexing="ij")
    img = np.zeros((height, width, 3), dtype=np.uint8)
    cream = np.array([244, 239, 230], dtype=np.uint8)
    indigo = np.array([29, 53, 102], dtype=np.uint8)
    crimson = np.array([166, 38, 38], dtype=np.uint8)

    # Bottom half: alternating checkerboard (high C); top half: wide solid stripes (low C)
    checker = ((xx // tile_px + yy // tile_px) % 2) == 0
    img[checker] = cream
    img[~checker] = indigo
    img[: height // 3, :] = crimson
    img[: height // 6, : width // 2] = cream
    return img


BUILTIN_GENERATORS = {
    "kashmiri_medallion": ("Kashmiri Toranj Medallion", generate_kashmiri_medallion_rgb),
    "mandelbrot": ("Mandelbrot Fractal", generate_mandelbrot_rgb),
    "checker_stress": ("Complexity Stress Pattern", generate_checker_stress_rgb),
}
