# Kashmir Talim Loom Studio & Compiler

Formalization, digitization, and closed-loop virtual loom execution for the traditional Kashmiri *Talim* carpet-weaving notation system—combined with a complexity-aware image-to-carpet raster compiler.

## Architecture

- **`src/kashmir_talim/`** — Python 3.11+ scientific & compiler core:
  - `palette.py`: Configurable `ColorKey` palettes, Kashmiri dye aliases (*Danth*, *Neel*, *Surkh*, *Sabz*, *Zard*, *Badami*, *Dalchini*, *Siyah*, etc.), above/below diacritic specs, sRGB ↔ CIELAB (`D65`), and vectorized `CIEDE2000`.
  - `talim_ast.py`: Formal AST (`CarpetSpec`, `RunToken`, `MacroToken`, `AlchBlock`, `TalimRow`, `TalimDocument`).
  - `compiler.py`: Bidirectional `Naqsha` (matrix) ↔ `TalimDocument` compiler, human-editable DSL parser/serializer, optional *Poras-petth* identical-row compression, and single/two-weaver *Vachun* oral chant generator.
  - `glyph_svg.py`: Authentic symbolic *Talim* scroll (`Kud`) SVG renderer using base count glyphs (`1–20`) and above/below color diacritics separated by `/` *Alch* markers.
  - `optimizer.py`: Area/Lanczos image resampling, CIELAB K-means++ palette extraction, Exact 1D Row-DP Potts solver minimizing `ΔE2000² + λ · transition` (with optional vertical coupling), and SSIM / PSNR / ΔE2000 evaluation.
  - `analytics.py`: Instruction complexity (`N`, `I`, `C = I/N`), per-color & foundation yarn consumption, parametric Srinagar labor estimates, and KPSI Pareto sweeps for minimum suitable knot density.
  - `loom_sim.py`: Deterministic virtual loom stepper (`KNOTTING` → `WEFT_PASS_1` → `WEFT_PASS_2` → `BEAT_UP` → `SHEAR` → `COMPLETE`) supporting single L→R and two-weaver inward execution.
  - `server.py` & `cli.py`: Local Starlette/Uvicorn HTTP API + SPA static server and CLI tool (`talim-sim`).
- **`web/`** — React + TypeScript + Vite Dual-Scale Web Loom UI:
  - Macro vertical loom HTML5 Canvas (front pile, back weaver view, ΔE error heatmap, active weaver cursors, weft/comb/shear overlays).
  - Animated Micro Operation Inspector (*Senneh* vs. *Ghiordes* knot geometry, single/double weft, *Dast-e-Panja* beat-up, *Meqraz* shearing).
  - Synchronized 3-mode *Talim* viewer (Authentic Symbolic SVG *Kud*, Numeric & *Vachun* chants with optional Web-Speech audio, and live Editable DSL compiler).
  - 7-Output Engineering & Production Analytics panel including interactive KPSI Pareto curve.

## Running Locally

```bash
# Install Python package (editable)
pip install --no-build-isolation --no-deps -e .

# Run Python test suite
pytest -v

# Build web UI (already built into web/dist if npm run build ran)
cd web && npm install && npm run build && cd ..

# Launch unified local server (API + Web UI) on http://127.0.0.1:8765
python -m kashmir_talim.server
```

Or run the CLI directly:

```bash
talim-sim compile --preset mandelbrot --width 64 --height 48 --colors 6 --lam 35 --out-dir ./out_mandelbrot
```
