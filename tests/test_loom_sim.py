"""Tests for deterministic step-by-step virtual Kashmiri loom execution."""

import numpy as np

from kashmir_talim.compiler import encode_matrix_to_talim
from kashmir_talim.loom_sim import LoomSimulator
from kashmir_talim.palette import default_heritage_palette
from kashmir_talim.talim_ast import CarpetSpec


def test_loom_simulator_full_single_weaver_run() -> None:
    pal = default_heritage_palette(limit=3)
    matrix = np.array([[0, 1, 2, 0], [2, 2, 1, 0]], dtype=np.int32)
    spec = CarpetSpec(
        width_knots=4,
        height_knots=2,
        execution_mode="single_ltr",
        weft_mode="single",
    )
    doc = encode_matrix_to_talim(matrix, pal, spec)
    sim = LoomSimulator(doc)

    # Row 0: 4 knotting substeps + WEFT_PASS_1 + BEAT_UP + SHEAR
    st = sim.state()
    assert st.weave_row == 0 and st.phase == "KNOTTING"
    assert st.active_placements[0].col == 0
    assert st.active_placements[0].color_code == "R"  # Bottom row starts with index 2 = Surkh (R)

    seen_phases = [st.phase]
    while st.phase != "COMPLETE":
        st = sim.step_micro()
        seen_phases.append(st.phase)

    assert "WEFT_PASS_1" in seen_phases
    assert "WEFT_PASS_2" not in seen_phases
    assert "BEAT_UP" in seen_phases
    assert "SHEAR" in seen_phases
    assert st.completed_knots == 8
    assert sim.visible_mask().all()


def test_loom_simulator_two_weaver_inward_odd_width_double_weft() -> None:
    pal = default_heritage_palette(limit=2)
    matrix = np.zeros((2, 5), dtype=np.int32)
    spec = CarpetSpec(
        width_knots=5,
        height_knots=2,
        execution_mode="two_weaver_inward",
        weft_mode="double",
    )
    doc = encode_matrix_to_talim(matrix, pal, spec)
    sim = LoomSimulator(doc)

    # Substep 0: left ties col 0, right ties col 4
    s0 = sim.state()
    assert {p.col for p in s0.active_placements} == {0, 4}

    # Substep 1: left ties col 1, right ties col 3
    s1 = sim.step_micro()
    assert {p.col for p in s1.active_placements} == {1, 3}

    # Substep 2: middle col 2 tied by right weaver (since mid = 5//2 = 2, right owns [2..4])
    s2 = sim.step_micro()
    assert [p.col for p in s2.active_placements] == [2]
    assert s2.completed_knots == 5

    # Next steps must pass WEFT_PASS_1 -> WEFT_PASS_2 -> BEAT_UP -> SHEAR
    assert sim.step_micro().phase == "WEFT_PASS_1"
    assert sim.step_micro().phase == "WEFT_PASS_2"
    assert sim.step_micro().phase == "BEAT_UP"
    assert sim.step_micro().phase == "SHEAR"

    # Seek back cleanly
    seeked = sim.seek(weave_row=1, phase="BEAT_UP")
    assert seeked.weave_row == 1 and seeked.phase == "BEAT_UP"
    assert seeked.completed_knots == 10
