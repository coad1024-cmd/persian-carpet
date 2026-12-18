"""Tests for complexity bounds, yarn material estimates, labor planning, and KPSI sweeps."""

import numpy as np

from kashmir_talim.analytics import (
    PRESET_LABOR_PROFILES,
    compute_complexity_metrics,
    estimate_labor,
    estimate_materials,
    sweep_kpsi_pareto,
)
from kashmir_talim.generators import generate_kashmiri_medallion_rgb
from kashmir_talim.palette import default_heritage_palette
from kashmir_talim.talim_ast import CarpetSpec


def test_complexity_exact_bounds() -> None:
    # Uniform carpet: I = H, C = 1/W
    solid = np.zeros((10, 25), dtype=np.int32)
    c_solid = compute_complexity_metrics(solid)
    assert c_solid.total_knots == 250
    assert c_solid.instruction_count == 10
    assert np.isclose(c_solid.complexity_index, 1.0 / 25.0)
    assert c_solid.single_knot_runs == 0

    # Checkerboard: every knot changes color, I = H*W, C = 1.0
    yy, xx = np.meshgrid(np.arange(10), np.arange(20), indexing="ij")
    checker = ((xx + yy) % 2).astype(np.int32)
    c_chk = compute_complexity_metrics(checker)
    assert c_chk.instruction_count == 200
    assert np.isclose(c_chk.complexity_index, 1.0)
    assert c_chk.single_knot_runs == 200


def test_materials_and_labor_monotonic_properties() -> None:
    pal = default_heritage_palette(limit=2)
    matrix = np.zeros((20, 40), dtype=np.int32)
    matrix[:, 20:] = 1
    spec_single = CarpetSpec(width_knots=40, height_knots=20, weft_mode="single", pile_height_mm=5.0)
    spec_double = CarpetSpec(width_knots=40, height_knots=20, weft_mode="double", pile_height_mm=8.0)

    m_s = estimate_materials(matrix, pal, spec_single)
    m_d = estimate_materials(matrix, pal, spec_double)
    assert m_d.total_pile_mass_g > m_s.total_pile_mass_g
    assert m_d.weft_mass_g > m_s.weft_mass_g
    assert sum(c.knot_count for c in m_s.per_color) == 800

    comp_easy = compute_complexity_metrics(matrix)
    hard_mat = np.indices((20, 40)).sum(axis=0) % 2
    comp_hard = compute_complexity_metrics(hard_mat)
    l_easy = estimate_labor(comp_easy, spec_double, PRESET_LABOR_PROFILES["trainee"])
    l_hard = estimate_labor(comp_hard, spec_double, PRESET_LABOR_PROFILES["trainee"])
    assert l_hard.wall_clock_hours > l_easy.wall_clock_hours


def test_kpsi_pareto_sweep_picks_valid_candidate() -> None:
    img = generate_kashmiri_medallion_rgb(120, 120)
    rec = sweep_kpsi_pareto(
        img,
        physical_width_inches=2.5,
        physical_height_inches=2.5,
        kpsi_candidates=[10, 14, 18, 22],
        num_colors=5,
        lambda_transition=25.0,
    )
    assert len(rec.points) == 4
    assert rec.recommended_kpsi in {10, 14, 18, 22}
    assert rec.points[0].total_knots < rec.points[-1].total_knots
