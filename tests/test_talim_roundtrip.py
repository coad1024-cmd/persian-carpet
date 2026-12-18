"""Tests for bidirectional Naqsha <-> Talim compilation, DSL parsing, and Vachun chants."""

import numpy as np
import pytest

from kashmir_talim.compiler import (
    TalimParseError,
    decode_talim_to_matrix,
    encode_matrix_to_talim,
    format_vachun_chant,
    parse_talim_dsl,
    serialize_talim_dsl,
)
from kashmir_talim.palette import default_heritage_palette
from kashmir_talim.talim_ast import CarpetSpec


@pytest.mark.parametrize("width,height,alch", [(7, 5, 4), (20, 6, 20), (45, 12, 20), (63, 15, 20)])
@pytest.mark.parametrize("compress_poras", [False, True])
def test_matrix_talim_dsl_roundtrip(width: int, height: int, alch: int, compress_poras: bool) -> None:
    rng = np.random.default_rng(100 + width + height)
    palette = default_heritage_palette(limit=5)
    matrix = rng.integers(0, 5, size=(height, width), dtype=np.int32)
    # Force an identical consecutive bottom-up row pair to test Poras-petth explicitly
    if height >= 3:
        matrix[height - 2] = matrix[height - 1]

    spec = CarpetSpec(
        title="Roundtrip Test",
        width_knots=width,
        height_knots=height,
        alch_size=alch,
    )
    doc = encode_matrix_to_talim(matrix, palette, spec, compress_poras_petth=compress_poras)
    decoded = decode_talim_to_matrix(doc)
    assert np.array_equal(decoded, matrix)

    # Verify every non-PORAS Alch block (except last) sums to exact alch_size
    for row in doc.rows:
        if not row.repeat_of_prev:
            for blk in row.blocks[:-1]:
                assert blk.total_knots() == alch

    dsl = serialize_talim_dsl(doc)
    reparsed = parse_talim_dsl(dsl)
    assert np.array_equal(decode_talim_to_matrix(reparsed), matrix)


def test_bottom_to_top_loom_order() -> None:
    palette = default_heritage_palette(limit=2)
    # Top row (index 0) is all color 1 (N); bottom row (index 1) is all color 0 (D)
    matrix = np.array([[1, 1, 1, 1], [0, 0, 0, 0]], dtype=np.int32)
    spec = CarpetSpec(width_knots=4, height_knots=2, alch_size=4)
    doc = encode_matrix_to_talim(matrix, palette, spec)
    # R1 (first woven, at bottom) must be 4D; R2 (top) must be 4N
    assert doc.rows[0].blocks[0].tokens[0].color_code == "D"  # type: ignore[union-attr]
    assert doc.rows[1].blocks[0].tokens[0].color_code == "N"  # type: ignore[union-attr]


def test_vachun_two_weaver_inward_splits_center() -> None:
    palette = default_heritage_palette(limit=3)
    # Single bottom row: [D, D, N, R, R] (width=5, mid=2 -> left=[D, D], right=[N, R, R] reversed -> 2R, 1N)
    matrix = np.array([[0, 0, 1, 2, 2]], dtype=np.int32)
    spec = CarpetSpec(width_knots=5, height_knots=1, alch_size=5, execution_mode="two_weaver_inward")
    doc = encode_matrix_to_talim(matrix, palette, spec)
    chants = format_vachun_chant(doc)
    assert len(chants) == 1
    assert chants[0].left_chant is not None and "2 Danth" in chants[0].left_chant
    assert chants[0].right_chant is not None
    # Right weaver works R->L inward, so starts with 2 Surkh then 1 Neel
    assert chants[0].right_chant.index("2 Surkh") < chants[0].right_chant.index("1 Neel")


def test_dsl_parser_accepts_minimal_script_and_rejects_bad_width() -> None:
    minimal = """
    # Header comment
    @color A #112233 "Midnight" dot:below # inline comment after hex
    @color B #F4EFE6 "Cream" arch:below
    4A 2B / 4B # row comment
    2A 4B / 2A 2B
    """
    doc = parse_talim_dsl(minimal)
    assert doc.spec.width_knots == 10
    assert doc.spec.height_knots == 2
    assert doc.palette.by_code("A").hex == "#112233"

    bad = """
    @size 6x2
    R1: 4D 2N
    R2: 3D 2N
    """
    with pytest.raises(TalimParseError):
        parse_talim_dsl(bad)
