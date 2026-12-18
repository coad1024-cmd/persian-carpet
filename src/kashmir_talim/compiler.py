"""Bidirectional Naqsha <-> Talim compiler, DSL parser/serializer, and Vachun chant generator."""

from __future__ import annotations

import re
import shlex
from dataclasses import dataclass

import numpy as np

from kashmir_talim.palette import ColorEntry, ColorKey, DiacriticSpec, default_heritage_palette
from kashmir_talim.talim_ast import (
    AlchBlock,
    CarpetSpec,
    MacroToken,
    RunToken,
    TalimDocument,
    TalimRow,
    TalimToken,
)


class TalimParseError(ValueError):
    """Raised when a Talim DSL document fails lexical, syntactic, or semantic checks."""

    def __init__(self, line_no: int, message: str) -> None:
        self.line_no = line_no
        self.message = message
        super().__init__(f"Line {line_no}: {message}")


def _runs_from_row_indices(row: np.ndarray, codes: list[str]) -> list[tuple[int, str]]:
    """Run-length encode a 1D integer color-index row left-to-right."""
    if row.ndim != 1 or len(row) == 0:
        raise ValueError("Row must be a non-empty 1D array")
    # Find indices where adjacent colors differ
    changes = np.flatnonzero(row[1:] != row[:-1]) + 1
    starts = np.concatenate(([0], changes))
    ends = np.concatenate((changes, [len(row)]))
    return [(int(e - s), codes[int(row[s])]) for s, e in zip(starts, ends)]


def _split_runs_into_alchs(runs: list[tuple[int, str]], alch_size: int) -> list[AlchBlock]:
    """Partition row runs into fixed-width Alch blocks (splitting runs across '/' boundaries)."""
    blocks: list[AlchBlock] = []
    cur_tokens: list[TalimToken] = []
    remaining_in_block = alch_size

    for count, code in runs:
        left = count
        while left > 0:
            take = min(left, remaining_in_block)
            cur_tokens.append(RunToken(count=take, color_code=code))
            left -= take
            remaining_in_block -= take
            if remaining_in_block == 0:
                blocks.append(AlchBlock(index=len(blocks), tokens=cur_tokens))
                cur_tokens = []
                remaining_in_block = alch_size

    if cur_tokens:
        blocks.append(AlchBlock(index=len(blocks), tokens=cur_tokens))
    return blocks


def encode_matrix_to_talim(
    matrix: np.ndarray,
    palette: ColorKey,
    spec: CarpetSpec,
    compress_poras_petth: bool = False,
) -> TalimDocument:
    """Compile an (H, W) top-down Naqsha knot matrix into a bottom-up TalimDocument."""
    arr = np.asarray(matrix, dtype=np.int32)
    if arr.ndim != 2:
        raise ValueError(f"Expected 2D matrix, got shape {arr.shape}")
    H, W = arr.shape
    if (W, H) != (spec.width_knots, spec.height_knots):
        raise ValueError(
            f"Matrix dimensions {(W, H)} (W×H) do not match spec {(spec.width_knots, spec.height_knots)}"
        )
    if arr.min() < 0 or arr.max() >= len(palette.colors):
        raise ValueError(f"Matrix color indices out of palette bounds [0, {len(palette.colors) - 1}]")

    codes = [c.code for c in palette.colors]
    rows: list[TalimRow] = []
    prev_weave_arr: np.ndarray | None = None

    # Physical weaving runs bottom-to-top, so weave_row=0 is matrix bottom row H-1.
    for w in range(H):
        img_row = arr[H - 1 - w]
        if compress_poras_petth and prev_weave_arr is not None and np.array_equal(img_row, prev_weave_arr):
            rows.append(TalimRow(weave_row=w, blocks=[], repeat_of_prev=True))
        else:
            runs = _runs_from_row_indices(img_row, codes)
            blocks = _split_runs_into_alchs(runs, spec.alch_size)
            rows.append(TalimRow(weave_row=w, blocks=blocks, repeat_of_prev=False))
        prev_weave_arr = img_row

    return TalimDocument(spec=spec, palette=palette, rows=rows)


def decode_talim_to_matrix(doc: TalimDocument) -> np.ndarray:
    """Compile a TalimDocument back into an (H, W) top-down Naqsha integer index matrix."""
    H, W = doc.spec.height_knots, doc.spec.width_knots
    code_idx = doc.palette.code_to_index()
    matrix = np.zeros((H, W), dtype=np.int32)
    prev_runs: list[RunToken] | None = None

    for row in doc.rows:
        runs = row.expanded_runs(prev_runs)
        y = H - 1 - row.weave_row
        col = 0
        for run in runs:
            matrix[y, col : col + run.count] = code_idx[run.color_code]
            col += run.count
        prev_runs = runs

    return matrix


def serialize_talim_dsl(doc: TalimDocument) -> str:
    """Serialize a TalimDocument into human-editable Kashmiri Talim DSL text."""
    s = doc.spec
    lines = [
        f"@title {s.title}",
        f"@size {s.width_knots}x{s.height_knots}",
        f"@kpsi {s.warp_kpsi:g}x{s.weft_kpsi:g}",
        f"@alch {s.alch_size}",
        f"@knot {s.knot_type}",
        f"@weft {s.weft_mode}",
        f"@execution {s.execution_mode}",
        f"@pile_mm {s.pile_height_mm:g}",
        "",
    ]
    for c in doc.palette.colors:
        k_part = f' "{c.kashmiri_name}"' if c.kashmiri_name else ""
        lines.append(f'@color {c.code} {c.hex} "{c.name}" {c.diacritic.to_dsl()}{k_part}')
    lines.append("")

    for row in doc.rows:
        prefix = f"R{row.weave_row + 1}:"
        if row.repeat_of_prev:
            lines.append(f"{prefix} PORAS")
            continue
        blk_strs: list[str] = []
        for blk in row.blocks:
            toks = []
            for tok in blk.tokens:
                if isinstance(tok, RunToken):
                    toks.append(f"{tok.count}{tok.color_code}")
                else:
                    toks.append(tok.op)
            blk_strs.append(" ".join(toks))
        lines.append(f"{prefix} " + " / ".join(blk_strs))
    return "\n".join(lines) + "\n"


_TOKEN_RE = re.compile(r"^(\d+)\s*([A-Za-z][A-Za-z0-9]*)$")
_ROW_PREFIX_RE = re.compile(r"^[Rr](\d+)\s*:\s*(.*)$")


def _strip_inline_comment(line: str) -> str:
    """Strip '#' comments while preserving quoted strings and hex codes like #F4EFE6."""
    in_quotes = False
    for idx, ch in enumerate(line):
        if ch == '"' and (idx == 0 or line[idx - 1] != "\\"):
            in_quotes = not in_quotes
        elif ch == "#" and not in_quotes:
            if idx == 0 or line[idx - 1].isspace():
                if not re.match(r"^#[0-9A-Fa-f]{6}(?:\s|$)", line[idx:]):
                    return line[:idx].strip()
    return line.strip()


def parse_talim_dsl(text: str) -> TalimDocument:
    """Parse human-editable Talim DSL text into a validated TalimDocument."""
    meta: dict[str, str] = {}
    colors: list[ColorEntry] = []
    raw_rows: list[tuple[int, int | None, str]] = []

    for line_no, raw_line in enumerate(text.splitlines(), start=1):
        stripped = _strip_inline_comment(raw_line)
        if not stripped:
            continue
        if stripped.startswith("@"):
            parts = stripped.split(None, 1)
            directive = parts[0][1:].lower()
            arg = parts[1].strip() if len(parts) > 1 else ""
            if directive == "color":
                try:
                    tokens = shlex.split(arg)
                except ValueError as exc:
                    raise TalimParseError(line_no, f"Malformed @color quotes: {exc}") from exc
                if len(tokens) < 4:
                    raise TalimParseError(
                        line_no,
                        "@color requires: CODE #HEX \"Name\" mark:above|below [\"KashmiriName\"]",
                    )
                try:
                    colors.append(
                        ColorEntry(
                            code=tokens[0],
                            hex=tokens[1],
                            name=tokens[2],
                            diacritic=DiacriticSpec.from_dsl(tokens[3]),
                            kashmiri_name=tokens[4] if len(tokens) > 4 else None,
                        )
                    )
                except Exception as exc:
                    raise TalimParseError(line_no, f"Invalid @color definition: {exc}") from exc
            else:
                meta[directive] = arg
            continue

        m = _ROW_PREFIX_RE.match(stripped)
        if m:
            row_num = int(m.group(1))
            body = m.group(2).strip()
            raw_rows.append((line_no, row_num - 1, body))
        else:
            raw_rows.append((line_no, None, stripped))

    if not raw_rows:
        raise TalimParseError(1, "Talim script contains no weave rows")

    palette = ColorKey(colors=colors) if colors else default_heritage_palette()

    parsed_rows: list[TalimRow] = []
    prev_runs: list[RunToken] | None = None
    for idx, (line_no, explicit_idx, body) in enumerate(raw_rows):
        if explicit_idx is not None and explicit_idx != idx:
            raise TalimParseError(
                line_no, f"Expected row R{idx + 1}, got R{explicit_idx + 1}"
            )
        upper = body.upper()
        if upper in ("PORAS", "PORAS_PETTH", "PORAS-PETTH"):
            if prev_runs is None:
                raise TalimParseError(line_no, "PORAS repeat cannot appear on the first row")
            row = TalimRow(weave_row=idx, blocks=[], repeat_of_prev=True)
            parsed_rows.append(row)
            continue

        # Split by '/' Alch delimiter (ignore trailing empty segment if user ends with '/')
        seg_strs = [s.strip() for s in body.split("/")]
        if seg_strs and seg_strs[-1] == "":
            seg_strs.pop()
        if not seg_strs:
            raise TalimParseError(line_no, "Empty row instruction")

        blocks: list[AlchBlock] = []
        for seg in seg_strs:
            if not seg:
                raise TalimParseError(line_no, "Empty Alch block between '/' delimiters")
            raw_toks = seg.split()
            tokens: list[TalimToken] = []
            # Support both "12D" and "12 D" pairs cleanly.
            i = 0
            while i < len(raw_toks):
                cur = raw_toks[i]
                if cur.upper() in ("PORAS", "PORAS_PETTH", "PORAS-PETTH"):
                    tokens.append(MacroToken(op="PORAS_PETTH"))
                    i += 1
                    continue
                if cur.isdigit():
                    if i + 1 >= len(raw_toks):
                        raise TalimParseError(line_no, f"Count '{cur}' missing color code")
                    tokens.append(RunToken(count=int(cur), color_code=raw_toks[i + 1]))
                    i += 2
                    continue
                tm = _TOKEN_RE.match(cur)
                if not tm:
                    raise TalimParseError(line_no, f"Unrecognized token '{cur}'")
                tokens.append(RunToken(count=int(tm.group(1)), color_code=tm.group(2)))
                i += 1
            blocks.append(AlchBlock(index=len(blocks), tokens=tokens))

        row = TalimRow(weave_row=idx, blocks=blocks, repeat_of_prev=False)
        try:
            prev_runs = row.expanded_runs(prev_runs)
        except Exception as exc:
            raise TalimParseError(line_no, str(exc)) from exc
        parsed_rows.append(row)

    # Resolve CarpetSpec (infer dimensions from rows if @size omitted).
    first_width = sum(r.count for r in parsed_rows[0].expanded_runs())
    if "size" in meta:
        try:
            w_str, h_str = meta["size"].lower().split("x")
            width_knots, height_knots = int(w_str), int(h_str)
        except Exception as exc:
            raise TalimParseError(1, f"Invalid @size '{meta['size']}', expected WxH") from exc
    else:
        width_knots, height_knots = first_width, len(parsed_rows)

    warp_kpsi, weft_kpsi = 18.0, 18.0
    if "kpsi" in meta:
        try:
            wk, fk = meta["kpsi"].lower().split("x")
            warp_kpsi, weft_kpsi = float(wk), float(fk)
        except Exception as exc:
            raise TalimParseError(1, f"Invalid @kpsi '{meta['kpsi']}', expected WxH") from exc

    spec = CarpetSpec(
        title=meta.get("title", "Custom Talim"),
        width_knots=width_knots,
        height_knots=height_knots,
        warp_kpsi=warp_kpsi,
        weft_kpsi=weft_kpsi,
        alch_size=int(meta.get("alch", "20")),
        knot_type=meta.get("knot", "senneh"),  # type: ignore[arg-type]
        weft_mode=meta.get("weft", "double"),  # type: ignore[arg-type]
        execution_mode=meta.get("execution", "two_weaver_inward"),  # type: ignore[arg-type]
        pile_height_mm=float(meta.get("pile_mm", "6.0")),
    )

    try:
        return TalimDocument(spec=spec, palette=palette, rows=parsed_rows)
    except Exception as exc:
        raise TalimParseError(1, str(exc)) from exc


@dataclass(frozen=True)
class VachunLine:
    """Spoken oral recitation script for one Talim row."""

    weave_row: int
    full_chant: str
    left_chant: str | None = None
    right_chant: str | None = None


def _color_label(entry: ColorEntry) -> str:
    return entry.kashmiri_name or entry.name


def _format_run_phrase(runs: list[RunToken], palette: ColorKey) -> str:
    return ", ".join(f"{r.count} {_color_label(palette.by_code(r.color_code))}" for r in runs)


def _coalesce_runs(runs: list[RunToken]) -> list[RunToken]:
    merged: list[RunToken] = []
    for r in runs:
        if merged and merged[-1].color_code == r.color_code:
            merged[-1] = RunToken(count=merged[-1].count + r.count, color_code=r.color_code)
        else:
            merged.append(RunToken(count=r.count, color_code=r.color_code))
    return merged


def _slice_runs(runs: list[RunToken], start: int, end: int) -> list[RunToken]:
    """Slice a run list across knot indices [start, end)."""
    sliced: list[RunToken] = []
    pos = 0
    for r in runs:
        r_end = pos + r.count
        ov_start = max(start, pos)
        ov_end = min(end, r_end)
        if ov_end > ov_start:
            sliced.append(RunToken(count=ov_end - ov_start, color_code=r.color_code))
        pos = r_end
    return _coalesce_runs(sliced)


def format_vachun_chant(doc: TalimDocument) -> list[VachunLine]:
    """Generate oral Vachun recitation lines (supporting single L->R and two-weaver inward)."""
    chants: list[VachunLine] = []
    prev_runs: list[RunToken] | None = None
    W = doc.spec.width_knots
    mid = W // 2

    for row in doc.rows:
        runs = row.expanded_runs(prev_runs)
        prev_runs = runs

        if row.repeat_of_prev:
            chants.append(
                VachunLine(
                    weave_row=row.weave_row,
                    full_chant=f"Row {row.weave_row + 1}: Poras-petth (repeat previous row)",
                    left_chant="Left (L→R): Poras-petth" if doc.spec.execution_mode == "two_weaver_inward" else None,
                    right_chant="Right (R→L): Poras-petth" if doc.spec.execution_mode == "two_weaver_inward" else None,
                )
            )
            continue

        block_phrases = []
        for blk in row.blocks:
            blk_runs = [t for t in blk.tokens if isinstance(t, RunToken)]
            block_phrases.append(_format_run_phrase(blk_runs, doc.palette))
        full = f"Row {row.weave_row + 1}: " + " — alch — ".join(block_phrases)

        if doc.spec.execution_mode == "two_weaver_inward" and W >= 2:
            left_runs = _slice_runs(runs, 0, mid)
            right_runs = list(reversed(_slice_runs(runs, mid, W)))
            left_str = f"Left weaver (L→R, {mid} knots): " + _format_run_phrase(left_runs, doc.palette)
            right_str = f"Right weaver (R→L, {W - mid} knots): " + _format_run_phrase(right_runs, doc.palette)
            chants.append(
                VachunLine(
                    weave_row=row.weave_row,
                    full_chant=full,
                    left_chant=left_str,
                    right_chant=right_str,
                )
            )
        else:
            chants.append(VachunLine(weave_row=row.weave_row, full_chant=full))
    return chants
