"""Authentic Kashmiri Talim symbolic SVG renderer (Leitner/Harris base glyphs + diacritics)."""

from __future__ import annotations

import html

from kashmir_talim.palette import ColorEntry, DiacriticSpec
from kashmir_talim.talim_ast import RunToken, TalimDocument, TalimRow

# Base count symbol SVG paths normalized into a 22x24 box centered around baseline y=0..24.
# Derived directly from primary Leitner (1882) and Harris Talim number keys.
_BASE_COUNT_PATHS: dict[int, list[str]] = {
    1: ['<circle cx="11" cy="12" r="4.8" fill="none" stroke="currentColor" stroke-width="1.9"/>'],
    2: [
        '<circle cx="11" cy="9.5" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/>',
        '<line x1="11" y1="13.7" x2="11" y2="21.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    ],
    3: [
        '<path d="M 4 17 Q 7 6 11 16 Q 15 6 18 17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
    ],
    4: [
        '<circle cx="11" cy="10" r="4.4" fill="none" stroke="currentColor" stroke-width="1.9"/>',
        '<line x1="11" y1="4.5" x2="11" y2="22" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    ],
    5: [
        '<path d="M 6.5 6.5 Q 11 13 15.5 6.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
        '<line x1="11" y1="10.5" x2="11" y2="21.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
    ],
    6: [
        '<path d="M 14.5 6.5 C 7 7 7.5 13 13.5 14 C 9 16 8.5 19.5 14 21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
    ],
    7: [
        '<path d="M 6.5 7.5 C 14.5 7 15 15 8.5 20.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
    ],
    8: [
        '<circle cx="11" cy="11.5" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/>',
        '<line x1="11" y1="6.5" x2="11" y2="22" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
        '<path d="M 11 6.5 Q 15 3.5 17 7.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    ],
    9: [
        '<path d="M 4.5 14 C 7 8 10 8 11 13 C 12 18 15 18 17.5 11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
    ],
    10: [
        '<circle cx="11" cy="12" r="6.8" fill="none" stroke="currentColor" stroke-width="1.8"/>',
        '<circle cx="11" cy="12" r="1.7" fill="currentColor"/>',
    ],
    11: [
        '<circle cx="11" cy="12" r="7.2" fill="none" stroke="currentColor" stroke-width="1.7"/>',
        '<circle cx="11" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/>',
    ],
    20: [
        '<ellipse cx="11" cy="12" rx="8.2" ry="6.2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
        '<circle cx="8" cy="12" r="1.5" fill="currentColor"/>',
        '<circle cx="14" cy="12" r="1.5" fill="currentColor"/>',
    ],
}


def decompose_count_glyphs(count: int) -> list[int]:
    """Decompose an integer knot count >= 1 into additive historical Talim base glyphs."""
    if count < 1:
        raise ValueError(f"Count must be >= 1, got {count}")
    if count in _BASE_COUNT_PATHS:
        return [count]
    parts: list[int] = []
    rem = count
    while rem >= 20:
        parts.append(20)
        rem -= 20
    if rem == 11:
        parts.append(11)
        rem = 0
    while rem >= 10:
        parts.append(10)
        rem -= 10
    if rem > 0:
        parts.append(rem)
    return parts


def _render_diacritic_svg(spec: DiacriticSpec, cx: float, cy: float) -> str:
    """Render a color diacritic centered at (cx, cy)."""
    m = spec.mark
    if m == "dot":
        return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="1.8" fill="currentColor"/>'
    if m == "two_dots":
        return (
            f'<circle cx="{cx - 3.2:.1f}" cy="{cy:.1f}" r="1.6" fill="currentColor"/>'
            f'<circle cx="{cx + 3.2:.1f}" cy="{cy:.1f}" r="1.6" fill="currentColor"/>'
        )
    if m == "three_dots":
        return (
            f'<circle cx="{cx:.1f}" cy="{cy - 2.3:.1f}" r="1.4" fill="currentColor"/>'
            f'<circle cx="{cx - 3.2:.1f}" cy="{cy + 1.8:.1f}" r="1.4" fill="currentColor"/>'
            f'<circle cx="{cx + 3.2:.1f}" cy="{cy + 1.8:.1f}" r="1.4" fill="currentColor"/>'
        )
    if m == "four_dots":
        return (
            f'<circle cx="{cx - 2.7:.1f}" cy="{cy - 2.2:.1f}" r="1.35" fill="currentColor"/>'
            f'<circle cx="{cx + 2.7:.1f}" cy="{cy - 2.2:.1f}" r="1.35" fill="currentColor"/>'
            f'<circle cx="{cx - 2.7:.1f}" cy="{cy + 2.2:.1f}" r="1.35" fill="currentColor"/>'
            f'<circle cx="{cx + 2.7:.1f}" cy="{cy + 2.2:.1f}" r="1.35" fill="currentColor"/>'
        )
    if m == "dash":
        return f'<line x1="{cx - 5:.1f}" y1="{cy:.1f}" x2="{cx + 5:.1f}" y2="{cy:.1f}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    if m == "vert_bar":
        return f'<line x1="{cx:.1f}" y1="{cy - 4:.1f}" x2="{cx:.1f}" y2="{cy + 4:.1f}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    if m == "double_bar":
        return (
            f'<line x1="{cx - 2.4:.1f}" y1="{cy - 4:.1f}" x2="{cx - 2.4:.1f}" y2="{cy + 4:.1f}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
            f'<line x1="{cx + 2.4:.1f}" y1="{cy - 4:.1f}" x2="{cx + 2.4:.1f}" y2="{cy + 4:.1f}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
        )
    if m == "cross":
        return (
            f'<line x1="{cx - 4:.1f}" y1="{cy:.1f}" x2="{cx + 4:.1f}" y2="{cy:.1f}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
            f'<line x1="{cx:.1f}" y1="{cy - 4:.1f}" x2="{cx:.1f}" y2="{cy + 4:.1f}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'
        )
    if m == "arch":
        return f'<path d="M {cx - 4.5:.1f} {cy + 2.5:.1f} Q {cx:.1f} {cy - 5:.1f} {cx + 4.5:.1f} {cy + 2.5:.1f}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    if m == "tee":
        return (
            f'<line x1="{cx - 4.5:.1f}" y1="{cy - 2.5:.1f}" x2="{cx + 4.5:.1f}" y2="{cy - 2.5:.1f}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
            f'<line x1="{cx:.1f}" y1="{cy - 2.5:.1f}" x2="{cx:.1f}" y2="{cy + 3.5:.1f}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
        )
    if m == "caret":
        return f'<path d="M {cx - 4:.1f} {cy - 2.2:.1f} L {cx:.1f} {cy + 2.5:.1f} L {cx + 4:.1f} {cy - 2.2:.1f}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
    # tilde
    return f'<path d="M {cx - 5:.1f} {cy + 1:.1f} Q {cx - 2.5:.1f} {cy - 3:.1f} {cx:.1f} {cy:.1f} T {cx + 5:.1f} {cy - 1:.1f}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'


def _render_token_group(
    run: RunToken,
    entry: ColorEntry,
    x_offset: float,
    y_offset: float,
) -> tuple[str, float]:
    """Render one composite (count glyph(s) + color diacritic) token and return (svg, width)."""
    glyphs = decompose_count_glyphs(run.count)
    glyph_w = 20.0
    total_w = len(glyphs) * glyph_w + 4.0
    cx = x_offset + total_w * 0.5
    diacritic_y = y_offset + (7.5 if entry.diacritic.position == "above" else 42.5)
    glyph_y = y_offset + 14.0

    title = html.escape(
        f"{run.count} × {entry.kashmiri_name or entry.name} ({entry.code} {entry.hex})"
    )
    parts = [f'<g class="talim-token" data-color="{html.escape(entry.code)}" data-count="{run.count}">']
    parts.append(f"<title>{title}</title>")
    # Subtle color swatch dot beside tooltip for quick visual verification on screen
    parts.append(
        f'<circle cx="{cx:.1f}" cy="{y_offset + 49.5:.1f}" r="2.2" fill="{entry.hex}" stroke="#4a3825" stroke-width="0.4" opacity="0.85"/>'
    )
    for g_idx, g_val in enumerate(glyphs):
        gx = x_offset + 2.0 + g_idx * glyph_w
        paths = "".join(_BASE_COUNT_PATHS[g_val])
        parts.append(f'<g transform="translate({gx:.1f},{glyph_y:.1f})">{paths}</g>')
    parts.append(_render_diacritic_svg(entry.diacritic, cx, diacritic_y))
    parts.append("</g>")
    return "".join(parts), total_w


def render_row_svg(row: TalimRow, doc: TalimDocument, row_height: float = 56.0) -> str:
    """Render a single TalimRow as an authentic standalone SVG strip."""
    x = 38.0
    body_parts: list[str] = [
        f'<text x="8" y="{row_height * 0.54:.1f}" font-family="monospace" font-size="11" fill="#5e4328">R{row.weave_row + 1}</text>'
    ]

    if row.repeat_of_prev:
        body_parts.append(
            f'<text x="{x:.1f}" y="{row_height * 0.56:.1f}" font-family="serif" font-style="italic" font-size="13" fill="#2c1d11">Poras-petth (repeat previous row)</text>'
        )
        width = 280.0
    else:
        for b_idx, blk in enumerate(row.blocks):
            if b_idx > 0:
                # Forward slash '/' marks Alch block boundary
                body_parts.append(
                    f'<line x1="{x + 3:.1f}" y1="43" x2="{x + 12:.1f}" y2="11" stroke="#7d2b1c" stroke-width="2.1" stroke-linecap="round"/>'
                )
                x += 17.0
            for tok in blk.tokens:
                if isinstance(tok, RunToken):
                    entry = doc.palette.by_code(tok.color_code)
                    svg_tok, w_tok = _render_token_group(tok, entry, x, 1.0)
                    body_parts.append(svg_tok)
                    x += w_tok + 2.0
                else:
                    body_parts.append(
                        f'<text x="{x:.1f}" y="{row_height * 0.55:.1f}" font-family="serif" font-size="12" fill="#7d2b1c">{tok.op}</text>'
                    )
                    x += 54.0
        width = max(240.0, x + 16.0)

    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width:.1f} {row_height:.1f}" '
        f'width="{width:.1f}" height="{row_height:.1f}" style="color:#1f160f;background:#ead6b9;">'
        + "".join(body_parts)
        + f'<line x1="0" y1="{row_height - 0.8:.1f}" x2="{width:.1f}" y2="{row_height - 0.8:.1f}" stroke="#8c6d4e" stroke-width="1"/>'
        + "</svg>"
    )


def render_talim_scroll_svg(doc: TalimDocument, max_rows: int | None = None) -> str:
    """Render an authentic full Talim scroll ('Kud') SVG read top-to-bottom."""
    rows_to_render = doc.rows[:max_rows] if max_rows is not None else doc.rows
    row_h = 56.0
    header_h = 34.0
    rendered_rows: list[str] = []
    max_w = 420.0

    for idx, row in enumerate(rows_to_render):
        y = header_h + idx * row_h
        x = 42.0
        parts: list[str] = [
            f'<text x="8" y="{y + row_h * 0.55:.1f}" font-family="monospace" font-size="11" fill="#5e4328">R{row.weave_row + 1}</text>'
        ]
        if row.repeat_of_prev:
            parts.append(
                f'<text x="{x:.1f}" y="{y + row_h * 0.56:.1f}" font-family="serif" font-style="italic" font-size="13" fill="#2c1d11">Poras-petth (repeat)</text>'
            )
            x += 180.0
        else:
            for b_idx, blk in enumerate(row.blocks):
                if b_idx > 0:
                    parts.append(
                        f'<line x1="{x + 3:.1f}" y1="{y + 43:.1f}" x2="{x + 12:.1f}" y2="{y + 11:.1f}" stroke="#7d2b1c" stroke-width="2.1" stroke-linecap="round"/>'
                    )
                    x += 17.0
                for tok in blk.tokens:
                    if isinstance(tok, RunToken):
                        entry = doc.palette.by_code(tok.color_code)
                        tok_svg, w_tok = _render_token_group(tok, entry, x, y + 1.0)
                        parts.append(tok_svg)
                        x += w_tok + 2.0
                    else:
                        parts.append(
                            f'<text x="{x:.1f}" y="{y + row_h * 0.55:.1f}" font-family="serif" font-size="12" fill="#7d2b1c">{tok.op}</text>'
                        )
                        x += 54.0
        parts.append(
            f'<line x1="0" y1="{y + row_h:.1f}" x2="100%" y2="{y + row_h:.1f}" stroke="#9b7c5b" stroke-width="1"/>'
        )
        max_w = max(max_w, x + 20.0)
        rendered_rows.append("".join(parts))

    total_h = header_h + len(rows_to_render) * row_h + 12.0
    title = html.escape(f"{doc.spec.title} — Talim Kud ({doc.spec.width_knots}×{doc.spec.height_knots}, Alch={doc.spec.alch_size})")
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {max_w:.1f} {total_h:.1f}" '
        f'width="{max_w:.1f}" height="{total_h:.1f}" style="color:#1f160f;background:#ead6b9;">'
        f'<rect width="{max_w:.1f}" height="{total_h:.1f}" fill="#ead6b9"/>'
        f'<text x="10" y="22" font-family="serif" font-weight="bold" font-size="14" fill="#3a2412">{title}</text>'
        f'<line x1="0" y1="{header_h:.1f}" x2="{max_w:.1f}" y2="{header_h:.1f}" stroke="#6c4d31" stroke-width="1.6"/>'
        + "".join(rendered_rows)
        + "</svg>"
    )
