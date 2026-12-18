"""Local Starlette HTTP API for image->Talim compilation, Pareto sweeps, and Loom UI."""

from __future__ import annotations

import base64
import io
import json
from dataclasses import asdict
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image
from starlette.applications import Starlette
from starlette.middleware.cors import CORSMiddleware
from starlette.middleware.gzip import GZipMiddleware
from starlette.requests import Request
from starlette.responses import JSONResponse, Response
from starlette.routing import Mount, Route
from starlette.staticfiles import StaticFiles

from kashmir_talim.analytics import (
    PRESET_LABOR_PROFILES,
    YarnSpec,
    build_full_analysis_bundle,
    compute_complexity_metrics,
    estimate_labor,
    estimate_materials,
    sweep_kpsi_pareto,
)
from kashmir_talim.compiler import (
    TalimParseError,
    decode_talim_to_matrix,
    format_vachun_chant,
    parse_talim_dsl,
    serialize_talim_dsl,
)
from kashmir_talim.generators import BUILTIN_GENERATORS
from kashmir_talim.glyph_svg import render_row_svg, render_talim_scroll_svg
from kashmir_talim.palette import default_heritage_palette
from kashmir_talim.talim_ast import CarpetSpec, TalimDocument


def _rgb_array_to_data_url(arr: np.ndarray) -> str:
    buf = io.BytesIO()
    Image.fromarray(arr.astype(np.uint8), mode="RGB").save(buf, format="PNG")
    b64 = base64.b64encode(buf.getvalue()).decode("ascii")
    return f"data:image/png;base64,{b64}"


def _serialize_compilation_bundle(
    doc: TalimDocument,
    knot_matrix: np.ndarray,
    labor_preset: str,
    yarn_spec: YarnSpec,
    target_rgb: np.ndarray | None = None,
    delta_e_map: np.ndarray | None = None,
    reconstruction: Any | None = None,
) -> dict[str, Any]:
    comp = compute_complexity_metrics(knot_matrix, doc=doc)
    mat = estimate_materials(knot_matrix, doc.palette, doc.spec, yarn_spec=yarn_spec)
    lp = PRESET_LABOR_PROFILES.get(labor_preset, PRESET_LABOR_PROFILES["trainee"])
    lab = estimate_labor(comp, doc.spec, profile=lp)
    chants = format_vachun_chant(doc)
    dsl = serialize_talim_dsl(doc)
    full_scroll_svg = render_talim_scroll_svg(doc, max_rows=min(len(doc.rows), 120))

    pal_rgb = doc.palette.rgb_array()
    reconstructed_rgb = pal_rgb[knot_matrix]

    rows_payload = []
    for r, ch in zip(doc.rows, chants):
        rows_payload.append(
            {
                "weave_row": r.weave_row,
                "repeat_of_prev": r.repeat_of_prev,
                "blocks": [
                    [
                        {"kind": tok.kind, "count": getattr(tok, "count", None), "color_code": getattr(tok, "color_code", None), "op": getattr(tok, "op", None)}
                        for tok in blk.tokens
                    ]
                    for blk in r.blocks
                ],
                "row_svg": render_row_svg(r, doc),
                "full_chant": ch.full_chant,
                "left_chant": ch.left_chant,
                "right_chant": ch.right_chant,
            }
        )

    payload: dict[str, Any] = {
        "spec": doc.spec.model_dump(),
        "palette": [c.model_dump() for c in doc.palette.colors],
        "knot_matrix": knot_matrix.tolist(),
        "reconstructed_data_url": _rgb_array_to_data_url(reconstructed_rgb),
        "target_data_url": _rgb_array_to_data_url(target_rgb) if target_rgb is not None else None,
        "delta_e_map": np.round(delta_e_map, 2).tolist() if delta_e_map is not None else None,
        "talim_dsl": dsl,
        "talim_scroll_svg": full_scroll_svg,
        "rows": rows_payload,
        "complexity": asdict(comp),
        "materials": {
            "per_color": [asdict(c) for c in mat.per_color],
            "total_pile_length_m": mat.total_pile_length_m,
            "total_pile_mass_g": mat.total_pile_mass_g,
            "warp_length_m": mat.warp_length_m,
            "warp_mass_g": mat.warp_mass_g,
            "weft_length_m": mat.weft_length_m,
            "weft_mass_g": mat.weft_mass_g,
        },
        "labor": asdict(lab),
        "reconstruction": asdict(reconstruction) if reconstruction is not None else None,
    }
    return payload


async def _extract_image_from_request(request: Request) -> tuple[np.ndarray, dict[str, Any]]:
    content_type = request.headers.get("content-type", "")
    if "multipart/form-data" in content_type:
        form = await request.form()
        params_raw = form.get("params")
        params: dict[str, Any] = json.loads(str(params_raw)) if params_raw else {}
        upload = form.get("file")
        if upload is not None and hasattr(upload, "read"):
            raw_bytes = await upload.read()
            pil_img = Image.open(io.BytesIO(raw_bytes)).convert("RGB")
            return np.asarray(pil_img, dtype=np.uint8), params
        preset_key = str(params.get("preset", "kashmiri_medallion"))
        _, gen_fn = BUILTIN_GENERATORS.get(preset_key, BUILTIN_GENERATORS["kashmiri_medallion"])
        return gen_fn(), params

    body = await request.json()
    if body.get("image_base64"):
        raw_b64 = body["image_base64"].split(",", 1)[-1]
        pil_img = Image.open(io.BytesIO(base64.b64decode(raw_b64))).convert("RGB")
        return np.asarray(pil_img, dtype=np.uint8), body
    preset_key = str(body.get("preset", "kashmiri_medallion"))
    _, gen_fn = BUILTIN_GENERATORS.get(preset_key, BUILTIN_GENERATORS["kashmiri_medallion"])
    return gen_fn(), body


async def api_health(_: Request) -> JSONResponse:
    return JSONResponse({"status": "ok", "version": "0.1.0"})


async def api_presets(_: Request) -> JSONResponse:
    generators = [{"id": k, "label": v[0]} for k, v in BUILTIN_GENERATORS.items()]
    labor_profiles = {k: v.model_dump() for k, v in PRESET_LABOR_PROFILES.items()}
    heritage = [c.model_dump() for c in default_heritage_palette().colors]
    return JSONResponse(
        {
            "generators": generators,
            "labor_profiles": labor_profiles,
            "heritage_palette": heritage,
        }
    )


async def api_compile_image(request: Request) -> JSONResponse:
    try:
        rgb, params = await _extract_image_from_request(request)
        width_knots = int(params.get("width_knots", 64))
        height_knots = int(params.get("height_knots", 64))
        kpsi = float(params.get("kpsi", 18.0))
        spec = CarpetSpec(
            title=str(params.get("title", "Kashmiri Carpet Blueprint")),
            width_knots=width_knots,
            height_knots=height_knots,
            warp_kpsi=float(params.get("warp_kpsi", kpsi)),
            weft_kpsi=float(params.get("weft_kpsi", kpsi)),
            alch_size=int(params.get("alch_size", 20)),
            knot_type=params.get("knot_type", "senneh"),
            weft_mode=params.get("weft_mode", "double"),
            execution_mode=params.get("execution_mode", "two_weaver_inward"),
            pile_height_mm=float(params.get("pile_height_mm", 6.0)),
        )
        num_colors = int(params.get("num_colors", 6))
        lam = float(params.get("lambda_transition", 35.0))
        compress_poras = bool(params.get("compress_poras_petth", False))
        use_heritage = bool(params.get("use_heritage_palette", False))
        fixed_pal = default_heritage_palette(limit=min(num_colors, 12)) if use_heritage else None
        labor_preset = str(params.get("labor_preset", "trainee"))
        yarn_spec = YarnSpec(pile_yarn_tex=float(params.get("pile_yarn_tex", 220.0)))
        resample_mode = str(params.get("resample_mode", "crisp"))
        if resample_mode not in ("crisp", "area"):
            resample_mode = "crisp"

        opt, doc, _, _, _, rec = build_full_analysis_bundle(
            rgb,
            spec=spec,
            num_colors=num_colors,
            lambda_transition=lam,
            compress_poras_petth=compress_poras,
            fixed_palette=fixed_pal,
            yarn_spec=yarn_spec,
            labor_profile=PRESET_LABOR_PROFILES.get(labor_preset),
            resample_mode=resample_mode,  # type: ignore[arg-type]
        )
        data = _serialize_compilation_bundle(
            doc,
            opt.knot_matrix,
            labor_preset=labor_preset,
            yarn_spec=yarn_spec,
            target_rgb=opt.target_rgb,
            delta_e_map=opt.delta_e_map,
            reconstruction=rec,
        )
        if params.get("run_pareto", False):
            pareto = sweep_kpsi_pareto(
                rgb,
                physical_width_inches=spec.physical_width_inches,
                physical_height_inches=spec.physical_height_inches,
                num_colors=num_colors,
                lambda_transition=lam,
                fixed_palette=fixed_pal,
                labor_profile=PRESET_LABOR_PROFILES.get(labor_preset),
                resample_mode=resample_mode,  # type: ignore[arg-type]
            )
            data["pareto"] = {
                "points": [asdict(p) for p in pareto.points],
                "recommended_kpsi": pareto.recommended_kpsi,
                "target_met": pareto.target_met,
                "rationale": pareto.rationale,
            }
        return JSONResponse(data)
    except Exception as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


async def api_compile_talim(request: Request) -> JSONResponse:
    try:
        body = await request.json()
        talim_dsl = str(body.get("talim_dsl", ""))
        doc = parse_talim_dsl(talim_dsl)
        matrix = decode_talim_to_matrix(doc)
        labor_preset = str(body.get("labor_preset", "trainee"))
        yarn_spec = YarnSpec(pile_yarn_tex=float(body.get("pile_yarn_tex", 220.0)))
        data = _serialize_compilation_bundle(
            doc,
            matrix,
            labor_preset=labor_preset,
            yarn_spec=yarn_spec,
        )
        return JSONResponse(data)
    except TalimParseError as exc:
        return JSONResponse({"error": exc.message, "line": exc.line_no}, status_code=400)
    except Exception as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


async def api_kpsi_pareto(request: Request) -> JSONResponse:
    try:
        rgb, params = await _extract_image_from_request(request)
        phys_w = float(params.get("physical_width_inches", 4.0))
        phys_h = float(params.get("physical_height_inches", 4.0))
        num_colors = int(params.get("num_colors", 6))
        lam = float(params.get("lambda_transition", 35.0))
        target_ssim = float(params.get("target_ssim", 0.72))
        target_de = float(params.get("target_max_delta_e", 8.5))
        use_heritage = bool(params.get("use_heritage_palette", False))
        fixed_pal = default_heritage_palette(limit=min(num_colors, 12)) if use_heritage else None
        labor_preset = str(params.get("labor_preset", "trainee"))
        kpsis = params.get("kpsi_candidates", [10, 12, 14, 16, 18, 20, 22, 24])
        resample_mode = str(params.get("resample_mode", "crisp"))
        if resample_mode not in ("crisp", "area"):
            resample_mode = "crisp"

        rec = sweep_kpsi_pareto(
            rgb,
            physical_width_inches=phys_w,
            physical_height_inches=phys_h,
            kpsi_candidates=[int(k) for k in kpsis],
            num_colors=num_colors,
            lambda_transition=lam,
            target_ssim=target_ssim,
            target_max_delta_e=target_de,
            fixed_palette=fixed_pal,
            labor_profile=PRESET_LABOR_PROFILES.get(labor_preset),
            resample_mode=resample_mode,  # type: ignore[arg-type]
        )
        return JSONResponse(
            {
                "points": [asdict(p) for p in rec.points],
                "recommended_kpsi": rec.recommended_kpsi,
                "target_met": rec.target_met,
                "rationale": rec.rationale,
            }
        )
    except Exception as exc:
        return JSONResponse({"error": str(exc)}, status_code=400)


def create_app(web_dist_dir: Path | None = None) -> Starlette:
    """Construct the Starlette ASGI application."""
    routes: list[Route | Mount] = [
        Route("/api/health", api_health, methods=["GET"]),
        Route("/api/presets", api_presets, methods=["GET"]),
        Route("/api/compile-image", api_compile_image, methods=["POST"]),
        Route("/api/compile-talim", api_compile_talim, methods=["POST"]),
        Route("/api/kpsi-pareto", api_kpsi_pareto, methods=["POST"]),
    ]

    dist = web_dist_dir or (Path(__file__).resolve().parents[2] / "web" / "dist")
    if dist.exists() and (dist / "index.html").exists():
        routes.append(Mount("/", app=StaticFiles(directory=str(dist), html=True), name="static"))
    else:
        async def _root(_: Request) -> Response:
            return Response(
                "Kashmir Talim API running. Build web/ or start Vite dev server.",
                media_type="text/plain",
            )
        routes.append(Route("/", _root, methods=["GET"]))

    app = Starlette(routes=routes)
    app.add_middleware(GZipMiddleware, minimum_size=1024)
    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],
        allow_methods=["*"],
        allow_headers=["*"],
    )
    return app


app = create_app()


def run_server(host: str = "127.0.0.1", port: int = 8765) -> None:
    """Start local Uvicorn server."""
    import uvicorn

    uvicorn.run(app, host=host, port=port)


if __name__ == "__main__":
    run_server()
