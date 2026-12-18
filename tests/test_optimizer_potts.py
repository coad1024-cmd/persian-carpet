"""Tests for CIELAB/CIEDE2000 color math and Exact Row-DP Potts optimization."""

import numpy as np

from kashmir_talim.analytics import compute_complexity_metrics
from kashmir_talim.generators import generate_checker_stress_rgb, generate_kashmiri_medallion_rgb
from kashmir_talim.optimizer import optimize_knot_matrix
from kashmir_talim.palette import default_heritage_palette, delta_e_cie2000, rgb_to_lab


def test_ciede2000_properties() -> None:
    rgb = np.array([[1.0, 1.0, 1.0], [0.0, 0.0, 0.0], [0.8, 0.1, 0.1]])
    lab = rgb_to_lab(rgb)
    same = delta_e_cie2000(lab, lab)
    assert np.allclose(same, 0.0, atol=1e-12)
    d01 = float(delta_e_cie2000(lab[0], lab[1]))
    d10 = float(delta_e_cie2000(lab[1], lab[0]))
    assert np.isclose(d01, d10)
    assert d01 > 90.0


def test_lambda_zero_matches_nearest_color_and_monotonic_complexity() -> None:
    img = generate_kashmiri_medallion_rgb(80, 80)
    pal = default_heritage_palette(limit=5)
    lam_values = [0.0, 20.0, 100.0, 400.0, 1500.0]

    prev_I = float("inf")
    prev_err = -1.0
    for lam in lam_values:
        res = optimize_knot_matrix(
            img,
            width_knots=40,
            height_knots=40,
            lambda_transition=lam,
            vertical_coupling=0.0,
            fixed_palette=pal,
        )
        comp = compute_complexity_metrics(res.knot_matrix)
        assert comp.instruction_count <= prev_I
        assert res.metrics.mean_delta_e2000 >= prev_err - 1e-6
        prev_I = comp.instruction_count
        prev_err = res.metrics.mean_delta_e2000

        if lam == 0.0:
            # Verify exact argmin match when lambda=0
            target_lab = rgb_to_lab(res.target_rgb.astype(np.float64) / 255.0)
            de = delta_e_cie2000(target_lab[:, :, None, :], pal.lab_array()[None, None, :, :])
            assert np.array_equal(res.knot_matrix, np.argmin(de, axis=2))


def test_row_dp_eliminates_low_contrast_single_knot_speckle() -> None:
    from kashmir_talim.palette import ColorEntry, ColorKey, DiacriticSpec

    pal = ColorKey(
        colors=[
            ColorEntry(code="D", hex="#F4EFE6", name="Cream", diacritic=DiacriticSpec(mark="arch", position="below")),
            ColorEntry(code="W", hex="#E4DFD6", name="Warm Cream", diacritic=DiacriticSpec(mark="dot", position="below")),
        ]
    )
    img = np.full((10, 20, 3), pal.colors[0].rgb, dtype=np.uint8)
    img[5, 10] = np.array(pal.colors[1].rgb, dtype=np.uint8)  # Exact match to W (small ΔE2000 from D)

    res_raw = optimize_knot_matrix(img, 20, 10, lambda_transition=0.0, vertical_coupling=0.0, fixed_palette=pal)
    res_opt = optimize_knot_matrix(img, 20, 10, lambda_transition=500.0, vertical_coupling=0.0, fixed_palette=pal)
    comp_raw = compute_complexity_metrics(res_raw.knot_matrix)
    comp_opt = compute_complexity_metrics(res_opt.knot_matrix)
    assert comp_raw.single_knot_runs == 1
    assert comp_opt.single_knot_runs == 0


def test_checker_stress_complexity_reduces_under_high_lambda() -> None:
    img = generate_checker_stress_rgb(40, 30, tile_px=1)
    res_low = optimize_knot_matrix(img, 40, 30, num_colors=3, lambda_transition=0.0)
    res_high = optimize_knot_matrix(img, 40, 30, num_colors=3, lambda_transition=3000.0)
    c_low = compute_complexity_metrics(res_low.knot_matrix).complexity_index
    c_high = compute_complexity_metrics(res_high.knot_matrix).complexity_index
    assert c_low > 0.65
    assert c_high < c_low


def test_chroma_salient_palette_preserves_small_vivid_accent() -> None:
    # 99% cream + navy background with a 1% vivid crimson stripe (simulating seal stripes)
    img = np.full((100, 100, 3), [244, 239, 230], dtype=np.uint8)
    img[:, :45] = np.array([25, 34, 58], dtype=np.uint8)
    img[40:60, 70:75] = np.array([220, 10, 40], dtype=np.uint8)  # 100 pixels = 1%

    res = optimize_knot_matrix(img, 100, 100, num_colors=4, lambda_transition=0.0, resample_mode="crisp")
    # Extracted palette must include a vivid red shade close to [220, 10, 40]
    rgbs = res.palette.rgb_array().astype(np.float64)
    min_red_dist = float(np.min(np.linalg.norm(rgbs - np.array([220.0, 10.0, 40.0]), axis=1)))
    assert min_red_dist < 15.0
