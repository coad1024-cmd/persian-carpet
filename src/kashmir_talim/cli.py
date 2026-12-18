"""CLI entry point for compiling images or Talim scripts from the command line."""

from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image

from kashmir_talim.analytics import (
    PRESET_LABOR_PROFILES,
    build_full_analysis_bundle,
    sweep_kpsi_pareto,
)
from kashmir_talim.compiler import format_vachun_chant, serialize_talim_dsl
from kashmir_talim.generators import BUILTIN_GENERATORS
from kashmir_talim.glyph_svg import render_talim_scroll_svg
from kashmir_talim.talim_ast import CarpetSpec


def main() -> None:
    parser = argparse.ArgumentParser(description="Kashmiri Talim Compiler & Carpet Analyzer")
    sub = parser.add_subparsers(dest="cmd", required=True)

    comp = sub.add_parser("compile", help="Compile an image or built-in generator into Talim")
    comp.add_argument("--preset", choices=list(BUILTIN_GENERATORS.keys()), default="kashmiri_medallion")
    comp.add_argument("--image", type=Path, default=None, help="Path to input PNG/JPG image")
    comp.add_argument("--width", type=int, default=60)
    comp.add_argument("--height", type=int, default=60)
    comp.add_argument("--colors", type=int, default=6)
    comp.add_argument("--lam", type=float, default=35.0)
    comp.add_argument("--kpsi", type=float, default=18.0)
    comp.add_argument("--poras", action="store_true", help="Enable Poras-petth row repeat compression")
    comp.add_argument("--out-dir", type=Path, default=Path("./out_talim"))

    args = parser.parse_args()
    if args.cmd == "compile":
        if args.image is not None:
            rgb = np.asarray(Image.open(args.image).convert("RGB"), dtype=np.uint8)
            title = args.image.stem
        else:
            title, fn = BUILTIN_GENERATORS[args.preset]
            rgb = fn()

        spec = CarpetSpec(
            title=title,
            width_knots=args.width,
            height_knots=args.height,
            warp_kpsi=args.kpsi,
            weft_kpsi=args.kpsi,
        )
        opt, doc, comp_m, mat, lab, rec = build_full_analysis_bundle(
            rgb,
            spec=spec,
            num_colors=args.colors,
            lambda_transition=args.lam,
            compress_poras_petth=args.poras,
            labor_profile=PRESET_LABOR_PROFILES["trainee"],
        )
        args.out_dir.mkdir(parents=True, exist_ok=True)
        (args.out_dir / "design.talim").write_text(serialize_talim_dsl(doc), encoding="utf-8")
        (args.out_dir / "talim_kud.svg").write_text(render_talim_scroll_svg(doc), encoding="utf-8")
        chants = format_vachun_chant(doc)
        (args.out_dir / "vachun_chant.txt").write_text(
            "\n".join(c.full_chant for c in chants) + "\n", encoding="utf-8"
        )
        Image.fromarray(opt.reconstructed_rgb).save(args.out_dir / "knot_preview.png")

        pareto = sweep_kpsi_pareto(
            rgb,
            physical_width_inches=spec.physical_width_inches,
            physical_height_inches=spec.physical_height_inches,
            num_colors=args.colors,
            lambda_transition=args.lam,
        )
        print(f"Title: {spec.title} ({spec.width_knots}x{spec.height_knots} @ {args.kpsi} KPSI)")
        print(f"Knots N={comp_m.total_knots}, Instructions I={comp_m.instruction_count}, C={comp_m.complexity_index:.4f}")
        print(f"Mean ΔE2000={rec.mean_delta_e2000:.2f}, SSIM={rec.ssim:.3f}")
        print(f"Total pile yarn: {mat.total_pile_mass_g:.1f} g ({mat.total_pile_length_m:.1f} m)")
        print(f"Estimated labor ({lab.profile_name}): {lab.wall_clock_hours:.1f} hrs ({lab.estimated_days:.1f} days)")
        print(f"Min suitable KPSI: {pareto.recommended_kpsi} ({pareto.rationale})")


if __name__ == "__main__":
    main()
