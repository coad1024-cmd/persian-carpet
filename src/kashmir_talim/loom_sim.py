"""Step-by-step deterministic Kashmiri virtual loom execution engine."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Literal

import numpy as np

from kashmir_talim.compiler import decode_talim_to_matrix, format_vachun_chant
from kashmir_talim.talim_ast import TalimDocument

LoomPhase = Literal["KNOTTING", "WEFT_PASS_1", "WEFT_PASS_2", "BEAT_UP", "SHEAR", "COMPLETE"]


@dataclass(frozen=True)
class KnotPlacement:
    """One active knot tied at a specific column by a weaver."""

    col: int
    color_code: str
    alch_index: int
    weaver: Literal["left", "right", "single"]


@dataclass(frozen=True)
class LoomStepState:
    """Snapshot of the physical loom state at a discrete execution step."""

    weave_row: int
    phase: LoomPhase
    knot_substep: int
    total_knot_substeps: int
    active_placements: tuple[KnotPlacement, ...]
    active_chant: str
    completed_knots: int
    total_knots: int
    row_progress_fraction: float


class LoomSimulator:
    """Executes a TalimDocument bottom-to-top on a virtual Kashmiri vertical loom."""

    def __init__(self, doc: TalimDocument) -> None:
        self.doc = doc
        self.matrix = decode_talim_to_matrix(doc)
        self.chants = format_vachun_chant(doc)
        self.H, self.W = self.matrix.shape
        self.codes = [c.code for c in doc.palette.colors]
        self._weave_row = 0
        self._phase_idx = 0
        self._knot_substep = 0

    def phases_for_row(self) -> tuple[LoomPhase, ...]:
        """Return ordered manufacturing phases for each row based on weft_mode."""
        if self.doc.spec.weft_mode == "double":
            return ("KNOTTING", "WEFT_PASS_1", "WEFT_PASS_2", "BEAT_UP", "SHEAR")
        return ("KNOTTING", "WEFT_PASS_1", "BEAT_UP", "SHEAR")

    def substeps_in_knotting(self) -> int:
        """Number of discrete knotting steps per row (halved when two weavers meet in center)."""
        if self.doc.spec.execution_mode == "two_weaver_inward" and self.W >= 2:
            return (self.W + 1) // 2
        return self.W

    def _placements_at_substep(self, weave_row: int, substep: int) -> tuple[KnotPlacement, ...]:
        img_y = self.H - 1 - weave_row
        alch = self.doc.spec.alch_size
        if self.doc.spec.execution_mode == "two_weaver_inward" and self.W >= 2:
            mid = self.W // 2
            placements: list[KnotPlacement] = []
            if substep < mid:
                c_idx = int(self.matrix[img_y, substep])
                placements.append(
                    KnotPlacement(
                        col=substep,
                        color_code=self.codes[c_idx],
                        alch_index=substep // alch,
                        weaver="left",
                    )
                )
            right_col = self.W - 1 - substep
            if right_col >= mid:
                c_idx = int(self.matrix[img_y, right_col])
                placements.append(
                    KnotPlacement(
                        col=right_col,
                        color_code=self.codes[c_idx],
                        alch_index=right_col // alch,
                        weaver="right",
                    )
                )
            return tuple(placements)

        c_idx = int(self.matrix[img_y, substep])
        return (
            KnotPlacement(
                col=substep,
                color_code=self.codes[c_idx],
                alch_index=substep // alch,
                weaver="single",
            ),
        )

    def state(self) -> LoomStepState:
        """Return current LoomStepState without mutating position."""
        total_n = self.H * self.W
        if self._weave_row >= self.H:
            return LoomStepState(
                weave_row=self.H - 1,
                phase="COMPLETE",
                knot_substep=0,
                total_knot_substeps=self.substeps_in_knotting(),
                active_placements=(),
                active_chant="Carpet weaving complete — ready for final unmounting & shearing.",
                completed_knots=total_n,
                total_knots=total_n,
                row_progress_fraction=1.0,
            )

        phases = self.phases_for_row()
        phase = phases[self._phase_idx]
        total_sub = self.substeps_in_knotting()
        chant = self.chants[self._weave_row].full_chant

        if phase == "KNOTTING":
            placements = self._placements_at_substep(self._weave_row, self._knot_substep)
            placed_in_row = self._knots_placed_up_to(self._knot_substep)
            row_frac = placed_in_row / self.W
        else:
            placements = ()
            placed_in_row = self.W
            row_frac = 1.0

        completed = self._weave_row * self.W + placed_in_row
        return LoomStepState(
            weave_row=self._weave_row,
            phase=phase,
            knot_substep=self._knot_substep,
            total_knot_substeps=total_sub,
            active_placements=placements,
            active_chant=chant,
            completed_knots=completed,
            total_knots=total_n,
            row_progress_fraction=row_frac,
        )

    def _knots_placed_up_to(self, substep: int) -> int:
        if self.doc.spec.execution_mode == "two_weaver_inward" and self.W >= 2:
            mid = self.W // 2
            left_done = min(substep + 1, mid)
            right_done = min(substep + 1, self.W - mid)
            return left_done + right_done
        return substep + 1

    def step_micro(self) -> LoomStepState:
        """Advance by a single knot substep or post-knot weft/beat/shear phase."""
        if self._weave_row >= self.H:
            return self.state()

        phases = self.phases_for_row()
        if phases[self._phase_idx] == "KNOTTING":
            if self._knot_substep + 1 < self.substeps_in_knotting():
                self._knot_substep += 1
            else:
                self._phase_idx += 1
                self._knot_substep = 0
        else:
            if self._phase_idx + 1 < len(phases):
                self._phase_idx += 1
            else:
                self._weave_row += 1
                self._phase_idx = 0
                self._knot_substep = 0
        return self.state()

    def step_row(self) -> LoomStepState:
        """Advance directly to the start of the next weave row (or COMPLETE)."""
        if self._weave_row < self.H:
            self._weave_row += 1
            self._phase_idx = 0
            self._knot_substep = 0
        return self.state()

    def seek(self, weave_row: int, phase: LoomPhase = "KNOTTING", knot_substep: int = 0) -> LoomStepState:
        """Jump deterministically to any row, phase, and knot substep."""
        if weave_row >= self.H or phase == "COMPLETE":
            self._weave_row = self.H
            self._phase_idx = 0
            self._knot_substep = 0
            return self.state()
        self._weave_row = max(0, weave_row)
        phases = self.phases_for_row()
        self._phase_idx = phases.index(phase) if phase in phases else 0
        max_sub = self.substeps_in_knotting() - 1
        self._knot_substep = max(0, min(knot_substep, max_sub)) if phase == "KNOTTING" else 0
        return self.state()

    def visible_mask(self) -> np.ndarray:
        """Return boolean (H, W) top-down mask of knots tied so far on the vertical loom."""
        mask = np.zeros((self.H, self.W), dtype=bool)
        if self._weave_row >= self.H:
            mask[:, :] = True
            return mask
        # All rows strictly below current weave_row are complete (bottom-to-top)
        if self._weave_row > 0:
            mask[self.H - self._weave_row :, :] = True

        img_y = self.H - 1 - self._weave_row
        if self.phases_for_row()[self._phase_idx] != "KNOTTING":
            mask[img_y, :] = True
            return mask

        if self.doc.spec.execution_mode == "two_weaver_inward" and self.W >= 2:
            mid = self.W // 2
            left_end = min(self._knot_substep + 1, mid)
            right_count = min(self._knot_substep + 1, self.W - mid)
            mask[img_y, :left_end] = True
            mask[img_y, self.W - right_count :] = True
        else:
            mask[img_y, : self._knot_substep + 1] = True
        return mask
