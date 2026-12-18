"""Tests for authentic Talim SVG glyph decomposition and scroll rendering."""

import xml.etree.ElementTree as ET

import numpy as np

from kashmir_talim.compiler import encode_matrix_to_talim
from kashmir_talim.glyph_svg import decompose_count_glyphs, render_row_svg, render_talim_scroll_svg
from kashmir_talim.palette import default_heritage_palette
from kashmir_talim.talim_ast import CarpetSpec


def test_decompose_count_glyphs_sums_exactly() -> None:
    for count in range(1, 75):
        parts = decompose_count_glyphs(count)
        assert sum(parts) == count
        assert all(p >= 1 for p in parts)


def test_svg_scroll_and_row_are_valid_xml_with_alch_and_poras() -> None:
    palette = default_heritage_palette(limit=4)
    matrix = np.zeros((3, 25), dtype=np.int32)
    matrix[2, 5:12] = 1
    matrix[1] = matrix[2]  # triggers Poras-petth on R2
    matrix[0, 20:] = 2

    spec = CarpetSpec(title="SVG Test", width_knots=25, height_knots=3, alch_size=20)
    doc = encode_matrix_to_talim(matrix, palette, spec, compress_poras_petth=True)

    full_svg = render_talim_scroll_svg(doc)
    root = ET.fromstring(full_svg)
    assert root.tag.endswith("svg")
    assert "Poras-petth" in full_svg

    row0_svg = render_row_svg(doc.rows[0], doc)
    row_root = ET.fromstring(row0_svg)
    assert row_root.tag.endswith("svg")
