"""Complexity metrics, yarn consumption, labor planning, and KPSI Pareto sweeps."""

from __future__ import annotations

from dataclasses import dataclass

import numpy as np
from pydantic import BaseModel, Field

from kashmir_talim.compiler import encode_matrix_to_talim
from kashmir_talim.optimizer import (
    OptimizationResult,
    ReconstructionMetrics,
    ResampleMode,
    optimize_knot_matrix,
)
from kashmir_talim.palette import ColorKey
from kashmir_talim.talim_ast import CarpetSpec, TalimDocument


class YarnSpec(BaseModel):
    """Editable physical yarn specification for material consumption estimation."""

    pile_yarn_tex: float = Field(220.0, gt=10.0, le=2000.0)  # grams per 1000 meters
    trim_allowance_mm: float = Field(3.0, ge=0.0, le=20.0)
    warp_waste_fraction: float = Field(0.15, ge=0.0, le=0.6)
    warp_tex: float = Field(260.0, gt=10.0, le=2000.0)
    weft_tex: float = Field(180.0, gt=10.0, le=2000.0)


class LaborProfile(BaseModel):
    """Editable Srinagar workshop timing model."""

    name: str = "Srinagar 1-Year Trainee"
    knots_per_hour_base: float = Field(450.0, gt=50.0, le=5000.0)
    color_switch_seconds: float = Field(2.5, ge=0.0, le=30.0)
    row_weft_beat_shear_seconds: float = Field(45.0, ge=0.0, le=600.0)
    num_weavers: int = Field(1, ge=1, le=6)
    hours_per_day: float = Field(6.0, gt=0.5, le=16.0)


PRESET_LABOR_PROFILES: dict[str, LaborProfile] = {
    "trainee": LaborProfile(
        name="Srinagar 1-Year Trainee",
        knots_per_hour_base=450.0,
        color_switch_seconds=2.5,
        row_weft_beat_shear_seconds=45.0,
        num_weavers=1,
        hours_per_day=6.0,
    ),
    "artisan": LaborProfile(
        name="Experienced Qaleenbaf",
        knots_per_hour_base=900.0,
        color_switch_seconds=1.1,
        row_weft_beat_shear_seconds=24.0,
        num_weavers=1,
        hours_per_day=7.0,
    ),
    "workshop_pair": LaborProfile(
        name="Two-Weaver Workshop Team",
        knots_per_hour_base=900.0,
        color_switch_seconds=1.1,
        row_weft_beat_shear_seconds=20.0,
        num_weavers=2,
        hours_per_day=7.5,
    ),
}


@dataclass(frozen=True)
class ComplexityMetrics:
    """Manufacturing instruction complexity metrics derived from knot matrix A."""

    height: int
    width: int
    total_knots: int  # N = H * W
    instruction_count: int  # I = H + sum 1(A[i,j] != A[i,j-1])
    complexity_index: float  # C = I / N in [1/W, 1]
    compressed_instruction_count: int  # With Poras-petth identical-row reuse
    poras_savings_fraction: float
    single_knot_runs: int
    max_runs_per_row: int
    mean_runs_per_row: float
    active_colors_used: int


@dataclass(frozen=True)
class ColorYarnUsage:
    """Per-shade knot counts and pile yarn consumption estimate."""

    code: str
    name: str
    kashmiri_name: str | None
    hex: str
    knot_count: int
    fraction: float
    estimated_length_m: float
    estimated_mass_g: float


@dataclass(frozen=True)
class MaterialEstimate:
    """Pile, warp, and weft yarn consumption estimates."""

    per_color: list[ColorYarnUsage]
    total_pile_length_m: float
    total_pile_mass_g: float
    warp_length_m: float
    warp_mass_g: float
    weft_length_m: float
    weft_mass_g: float


@dataclass(frozen=True)
class LaborEstimate:
    """Estimated weaving duration decomposed into knotting, color-switching, and finishing per row."""

    profile_name: str
    knotting_hours: float
    color_switch_hours: float
    weft_beat_shear_hours: float
    total_weaver_hours: float
    wall_clock_hours: float
    estimated_days: float


@dataclass(frozen=True)
class KpsiSweepPoint:
    """One KPSI candidate along the Fidelity vs. Complexity Pareto frontier."""

    kpsi: int
    width_knots: int
    height_knots: int
    total_knots: int
    instruction_count: int
    complexity_index: float
    mean_delta_e2000: float
    ssim: float
    estimated_days: float


@dataclass(frozen=True)
class KpsiRecommendation:
    """Pareto sweep results plus minimum suitable KPSI verdict."""

    points: list[KpsiSweepPoint]
    recommended_kpsi: int
    target_met: bool
    rationale: str


def compute_complexity_metrics(
    matrix: np.ndarray,
    doc: TalimDocument | None = None,
) -> ComplexityMetrics:
    """Compute exact run-length instruction complexity C = I / N and single-knot speckle stats."""
    arr = np.asarray(matrix, dtype=np.int32)
    H, W = arr.shape
    N = H * W
    if W > 1:
        transitions = arr[:, 1:] != arr[:, :-1]
        row_runs = 1 + np.sum(transitions, axis=1)
    else:
        row_runs = np.ones(H, dtype=np.int32)
    I = int(np.sum(row_runs))

    # Count isolated 1-knot runs and Poras-petth identical consecutive weave rows
    single_runs = 0
    for i in range(H):
        row = arr[i]
        changes = np.flatnonzero(row[1:] != row[:-1]) + 1
        starts = np.concatenate(([0], changes))
        ends = np.concatenate((changes, [W]))
        single_runs += int(np.sum((ends - starts) == 1))

    # Bottom-to-top weave row order identical-row detection
    weave_rows = arr[::-1]
    poras_rows = 0
    compressed_I = int(row_runs[H - 1])
    for w in range(1, H):
        if np.array_equal(weave_rows[w], weave_rows[w - 1]):
            poras_rows += 1
            compressed_I += 1
        else:
            compressed_I += int(row_runs[H - 1 - w])

    return ComplexityMetrics(
        height=H,
        width=W,
        total_knots=N,
        instruction_count=I,
        complexity_index=float(I / N),
        compressed_instruction_count=compressed_I,
        poras_savings_fraction=float(1.0 - compressed_I / I) if I > 0 else 0.0,
        single_knot_runs=single_runs,
        max_runs_per_row=int(np.max(row_runs)),
        mean_runs_per_row=float(np.mean(row_runs)),
        active_colors_used=int(len(np.unique(arr))),
    )


def estimate_materials(
    matrix: np.ndarray,
    palette: ColorKey,
    spec: CarpetSpec,
    yarn_spec: YarnSpec | None = None,
) -> MaterialEstimate:
    """Compute per-color pile yarn usage plus cotton/silk foundation warp and weft estimates."""
    ys = yarn_spec or YarnSpec()
    arr = np.asarray(matrix, dtype=np.int32)
    H, W = arr.shape
    N = H * W

    warp_pitch_mm = 25.4 / spec.warp_kpsi
    # Approximate geometric wrap around 2 warps + 2 vertical pile legs + trim allowance
    wrap_factor = 3.2 if spec.knot_type == "senneh" else 3.6
    length_per_knot_mm = wrap_factor * warp_pitch_mm + 2.0 * (spec.pile_height_mm + ys.trim_allowance_mm)
    length_per_knot_m = length_per_knot_mm / 1000.0
    g_per_m_pile = ys.pile_yarn_tex / 1000.0

    counts = np.bincount(arr.ravel(), minlength=len(palette.colors))
    per_color: list[ColorYarnUsage] = []
    for idx, entry in enumerate(palette.colors):
        cnt = int(counts[idx])
        len_m = cnt * length_per_knot_m
        mass_g = len_m * g_per_m_pile
        per_color.append(
            ColorYarnUsage(
                code=entry.code,
                name=entry.name,
                kashmiri_name=entry.kashmiri_name,
                hex=entry.hex,
                knot_count=cnt,
                fraction=float(cnt / N) if N > 0 else 0.0,
                estimated_length_m=len_m,
                estimated_mass_g=mass_g,
            )
        )

    total_pile_len = sum(c.estimated_length_m for c in per_color)
    total_pile_mass = sum(c.estimated_mass_g for c in per_color)

    width_m = spec.physical_width_inches * 0.0254
    height_m = spec.physical_height_inches * 0.0254
    # 2 warp threads per knot column + selvedge pairs + loom beam waste
    num_warp_threads = 2 * W + 4
    warp_len_m = num_warp_threads * height_m * (1.0 + ys.warp_waste_fraction)
    warp_mass_g = warp_len_m * (ys.warp_tex / 1000.0)

    weft_shots = H * (2 if spec.weft_mode == "double" else 1)
    weft_len_m = weft_shots * width_m * 1.05  # 5% crimp/take-up allowance
    weft_mass_g = weft_len_m * (ys.weft_tex / 1000.0)

    return MaterialEstimate(
        per_color=per_color,
        total_pile_length_m=total_pile_len,
        total_pile_mass_g=total_pile_mass,
        warp_length_m=warp_len_m,
        warp_mass_g=warp_mass_g,
        weft_length_m=weft_len_m,
        weft_mass_g=weft_mass_g,
    )


def estimate_labor(
    complexity: ComplexityMetrics,
    spec: CarpetSpec,
    profile: LaborProfile | None = None,
) -> LaborEstimate:
    """Estimate production duration separating base knotting, color switches, and weft/beat-up."""
    lp = profile or LaborProfile()
    knotting_h = complexity.total_knots / lp.knots_per_hour_base
    switch_h = (complexity.instruction_count * lp.color_switch_seconds) / 3600.0
    weft_factor = 1.0 if spec.weft_mode == "double" else 0.7
    row_ops_h = (
        complexity.height * lp.row_weft_beat_shear_seconds * weft_factor
    ) / 3600.0

    total_weaver_h = knotting_h + switch_h + row_ops_h
    wall_h = total_weaver_h / lp.num_weavers
    days = wall_h / lp.hours_per_day
    return LaborEstimate(
        profile_name=lp.name,
        knotting_hours=knotting_h,
        color_switch_hours=switch_h,
        weft_beat_shear_hours=row_ops_h,
        total_weaver_hours=total_weaver_h,
        wall_clock_hours=wall_h,
        estimated_days=days,
    )


def sweep_kpsi_pareto(
    image_rgb: np.ndarray,
    physical_width_inches: float,
    physical_height_inches: float,
    kpsi_candidates: list[int] | None = None,
    num_colors: int = 8,
    lambda_transition: float = 35.0,
    target_ssim: float = 0.75,
    target_max_delta_e: float = 8.0,
    fixed_palette: ColorKey | None = None,
    labor_profile: LaborProfile | None = None,
    resample_mode: ResampleMode = "crisp",
) -> KpsiRecommendation:
    """Sweep knot densities to map the Fidelity vs. Effort Pareto frontier and pick min KPSI."""
    candidates = sorted(kpsi_candidates or [10, 12, 14, 16, 18, 20, 22, 24])
    points: list[KpsiSweepPoint] = []
    first_passing: int | None = None

    for kpsi in candidates:
        W = max(8, int(round(physical_width_inches * kpsi)))
        H = max(8, int(round(physical_height_inches * kpsi)))
        opt = optimize_knot_matrix(
            image_rgb,
            width_knots=W,
            height_knots=H,
            num_colors=num_colors,
            lambda_transition=lambda_transition,
            fixed_palette=fixed_palette,
            resample_mode=resample_mode,
        )
        comp = compute_complexity_metrics(opt.knot_matrix)
        spec = CarpetSpec(
            width_knots=W,
            height_knots=H,
            warp_kpsi=float(kpsi),
            weft_kpsi=float(kpsi),
        )
        labor = estimate_labor(comp, spec, profile=labor_profile)
        pt = KpsiSweepPoint(
            kpsi=kpsi,
            width_knots=W,
            height_knots=H,
            total_knots=comp.total_knots,
            instruction_count=comp.instruction_count,
            complexity_index=comp.complexity_index,
            mean_delta_e2000=opt.metrics.mean_delta_e2000,
            ssim=opt.metrics.ssim,
            estimated_days=labor.estimated_days,
        )
        points.append(pt)
        if (
            first_passing is None
            and pt.ssim >= target_ssim
            and pt.mean_delta_e2000 <= target_max_delta_e
        ):
            first_passing = kpsi

    if first_passing is not None:
        return KpsiRecommendation(
            points=points,
            recommended_kpsi=first_passing,
            target_met=True,
            rationale=(
                f"{first_passing}×{first_passing} KPSI is the lowest density meeting "
                f"SSIM >= {target_ssim:.2f} and mean ΔE2000 <= {target_max_delta_e:.1f}."
            ),
        )

    # Fallback: Kneedle-style geometric distance to ideal (max SSIM, min N) on normalized Pareto curve
    if len(points) >= 3:
        ns = np.array([p.total_knots for p in points], dtype=np.float64)
        ss = np.array([p.ssim for p in points], dtype=np.float64)
        n_norm = (ns - ns.min()) / max(1.0, ns.max() - ns.min())
        s_norm = (ss - ss.min()) / max(1e-6, ss.max() - ss.min())
        # Maximize vertical gain above diagonal (s_norm - n_norm)
        knee_idx = int(np.argmax(s_norm - n_norm))
        rec_kpsi = points[knee_idx].kpsi
    else:
        rec_kpsi = points[-1].kpsi

    return KpsiRecommendation(
        points=points,
        recommended_kpsi=rec_kpsi,
        target_met=False,
        rationale=(
            f"Target thresholds (SSIM >= {target_ssim:.2f}, ΔE <= {target_max_delta_e:.1f}) "
            f"not reached up to {candidates[-1]} KPSI; {rec_kpsi}×{rec_kpsi} KPSI is the Pareto knee."
        ),
    )


def build_full_analysis_bundle(
    image_rgb: np.ndarray,
    spec: CarpetSpec,
    num_colors: int = 8,
    lambda_transition: float = 35.0,
    compress_poras_petth: bool = False,
    fixed_palette: ColorKey | None = None,
    yarn_spec: YarnSpec | None = None,
    labor_profile: LaborProfile | None = None,
    resample_mode: ResampleMode = "crisp",
) -> tuple[
    OptimizationResult,
    TalimDocument,
    ComplexityMetrics,
    MaterialEstimate,
    LaborEstimate,
    ReconstructionMetrics,
]:
    """Run the full Image -> Optimization -> Talim -> Analytics pipeline."""
    opt = optimize_knot_matrix(
        image_rgb,
        width_knots=spec.width_knots,
        height_knots=spec.height_knots,
        num_colors=num_colors,
        lambda_transition=lambda_transition,
        fixed_palette=fixed_palette,
        resample_mode=resample_mode,
    )
    doc = encode_matrix_to_talim(
        opt.knot_matrix,
        palette=opt.palette,
        spec=spec,
        compress_poras_petth=compress_poras_petth,
    )
    comp = compute_complexity_metrics(opt.knot_matrix, doc=doc)
    mat = estimate_materials(opt.knot_matrix, opt.palette, spec, yarn_spec=yarn_spec)
    lab = estimate_labor(comp, spec, profile=labor_profile)
    return opt, doc, comp, mat, lab, opt.metrics
