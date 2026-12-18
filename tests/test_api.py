"""Integration tests for the Starlette HTTP API endpoints."""

from starlette.testclient import TestClient

from kashmir_talim.server import create_app


def test_api_health_presets_and_compile_roundtrip() -> None:
    client = TestClient(create_app())

    r_health = client.get("/api/health")
    assert r_health.status_code == 200
    assert r_health.json()["status"] == "ok"

    r_presets = client.get("/api/presets")
    assert r_presets.status_code == 200
    presets = r_presets.json()
    assert any(g["id"] == "mandelbrot" for g in presets["generators"])

    # Compile built-in Kashmiri medallion with Pareto sweep
    r_img = client.post(
        "/api/compile-image",
        json={
            "preset": "kashmiri_medallion",
            "width_knots": 32,
            "height_knots": 32,
            "num_colors": 5,
            "lambda_transition": 30.0,
            "run_pareto": True,
        },
    )
    assert r_img.status_code == 200
    payload = r_img.json()
    assert len(payload["knot_matrix"]) == 32
    assert len(payload["rows"]) == 32
    assert payload["complexity"]["total_knots"] == 1024
    assert payload["pareto"]["recommended_kpsi"] > 0

    # Feed generated Talim DSL back into /api/compile-talim and verify identical knot matrix
    r_talim = client.post(
        "/api/compile-talim",
        json={"talim_dsl": payload["talim_dsl"]},
    )
    assert r_talim.status_code == 200
    talim_payload = r_talim.json()
    assert talim_payload["knot_matrix"] == payload["knot_matrix"]

    # Invalid Talim must return structured 400 error with line number
    r_bad = client.post(
        "/api/compile-talim",
        json={"talim_dsl": "@size 4x1\nR1: 3D\n"},
    )
    assert r_bad.status_code == 400
    assert "error" in r_bad.json()

    # Built frontend static serving check
    r_root = client.get("/")
    assert r_root.status_code == 200
    assert "Kashmir Talim Loom Studio" in r_root.text
