"""Formal Abstract Syntax Tree (AST) for Kashmiri carpet Talim specifications."""

from __future__ import annotations

from typing import Literal, Union

from pydantic import BaseModel, Field, model_validator

from kashmir_talim.palette import ColorKey

KnotType = Literal["senneh", "ghiordes"]
WeftMode = Literal["single", "double"]
ExecutionMode = Literal["single_ltr", "two_weaver_inward"]


class CarpetSpec(BaseModel):
    """Physical and structural configuration of the woven carpet on the loom."""

    title: str = "Untitled Carpet"
    width_knots: int = Field(..., ge=1, le=2000)
    height_knots: int = Field(..., ge=1, le=2000)
    warp_kpsi: float = Field(18.0, gt=0.0, le=60.0)
    weft_kpsi: float = Field(18.0, gt=0.0, le=60.0)
    alch_size: int = Field(20, ge=1, le=100)
    knot_type: KnotType = "senneh"
    weft_mode: WeftMode = "double"
    execution_mode: ExecutionMode = "two_weaver_inward"
    pile_height_mm: float = Field(6.0, gt=0.5, le=30.0)

    @property
    def physical_width_inches(self) -> float:
        """Carpet width in inches."""
        return self.width_knots / self.warp_kpsi

    @property
    def physical_height_inches(self) -> float:
        """Carpet height in inches."""
        return self.height_knots / self.weft_kpsi


class RunToken(BaseModel):
    """Consecutive run of knots in a single dyed shade."""

    kind: Literal["run"] = "run"
    count: int = Field(..., ge=1)
    color_code: str


class MacroToken(BaseModel):
    """Optional traditional shorthand macro (e.g. Poras-petth exact repeat)."""

    kind: Literal["macro"] = "macro"
    op: Literal["PORAS_PETTH"] = "PORAS_PETTH"


TalimToken = Union[RunToken, MacroToken]


class AlchBlock(BaseModel):
    """Structural group of warps/knots (traditionally 20 knots) ending with '/'."""

    index: int = Field(..., ge=0)
    tokens: list[TalimToken]

    def total_knots(self, prev_block: "AlchBlock | None" = None) -> int:
        """Return total knots represented by this block."""
        total = 0
        for tok in self.tokens:
            if isinstance(tok, RunToken):
                total += tok.count
            elif tok.op == "PORAS_PETTH":
                if prev_block is None:
                    raise ValueError("PORAS_PETTH macro cannot appear without a preceding row block")
                total += prev_block.total_knots()
        return total


class TalimRow(BaseModel):
    """Single horizontal line of Talim instructions corresponding to weave row w (0 = bottom)."""

    weave_row: int = Field(..., ge=0)
    blocks: list[AlchBlock]
    repeat_of_prev: bool = False

    def expanded_runs(self, prev_runs: list[RunToken] | None = None) -> list[RunToken]:
        """Expand macros and coalesce adjacent identical colors across Alch boundaries."""
        if self.repeat_of_prev:
            if prev_runs is None:
                raise ValueError(f"Row {self.weave_row + 1} uses PORAS_PETTH on the first row")
            return [RunToken(count=r.count, color_code=r.color_code) for r in prev_runs]

        raw_runs: list[RunToken] = []
        for blk in self.blocks:
            for tok in blk.tokens:
                if isinstance(tok, RunToken):
                    raw_runs.append(tok)
                elif tok.op == "PORAS_PETTH":
                    if prev_runs is None:
                        raise ValueError(f"Row {self.weave_row + 1} uses PORAS_PETTH on the first row")
                    raw_runs.extend(prev_runs)
        return raw_runs


class TalimDocument(BaseModel):
    """Complete formal Talim scroll plus loom specification and color key."""

    spec: CarpetSpec
    palette: ColorKey
    rows: list[TalimRow]

    @model_validator(mode="after")
    def _validate_structure(self) -> "TalimDocument":
        if len(self.rows) != self.spec.height_knots:
            raise ValueError(
                f"Expected {self.spec.height_knots} Talim rows, got {len(self.rows)}"
            )
        valid_codes = set(self.palette.code_to_index().keys())
        prev_runs: list[RunToken] | None = None
        for idx, row in enumerate(self.rows):
            if row.weave_row != idx:
                raise ValueError(f"Expected weave_row {idx}, got {row.weave_row}")
            runs = row.expanded_runs(prev_runs)
            row_width = sum(r.count for r in runs)
            if row_width != self.spec.width_knots:
                raise ValueError(
                    f"Talim row R{idx + 1} sums to {row_width} knots, expected {self.spec.width_knots}"
                )
            for r in runs:
                if r.color_code not in valid_codes:
                    raise ValueError(f"Unknown color code '{r.color_code}' on row R{idx + 1}")
            prev_runs = runs
        return self
