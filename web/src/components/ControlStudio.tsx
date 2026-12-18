import React, { useEffect, useRef, useState } from "react";
import { Upload, Sparkles, Gauge } from "lucide-react";
import type { CompileImageParams, PresetsResponse } from "../types";

interface Props {
  params: CompileImageParams;
  presets: PresetsResponse | null;
  loading: boolean;
  paretoLoading: boolean;
  hasUploadedImage: boolean;
  onChange: (patch: Partial<CompileImageParams>) => void;
  onUploadImage: (dataUrl: string, filename: string) => void;
  onClearUpload: () => void;
  onCompile: () => void;
  onRunPareto: () => void;
}

const MIN_KNOTS = 8;
const MAX_KNOTS = 512;

export const ControlStudio: React.FC<Props> = ({
  params,
  presets,
  loading,
  paretoLoading,
  hasUploadedImage,
  onChange,
  onUploadImage,
  onClearUpload,
  onCompile,
  onRunPareto,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [widthInput, setWidthInput] = useState(String(params.width_knots));
  const [heightInput, setHeightInput] = useState(String(params.height_knots));

  useEffect(() => {
    setWidthInput(String(params.width_knots));
  }, [params.width_knots]);

  useEffect(() => {
    setHeightInput(String(params.height_knots));
  }, [params.height_knots]);

  const commitDimension = (field: "width_knots" | "height_knots", raw: string, setter: (v: string) => void) => {
    const parsed = parseInt(raw, 10);
    const clamped = Number.isFinite(parsed)
      ? Math.max(MIN_KNOTS, Math.min(MAX_KNOTS, parsed))
      : 64;
    setter(String(clamped));
    onChange({ [field]: clamped });
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUploadImage(reader.result, file.name.replace(/\.[^.]+$/, ""));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <aside className="studio-rail">
      <section className="panel-card">
        <div className="panel-header">
          <Sparkles size={15} />
          <h2>1. Design Source</h2>
        </div>

        <div className="field-group">
          <label>Built-in Patterns & Math Rasters</label>
          <div className="preset-pills">
            {(presets?.generators || []).map((g) => (
              <button
                key={g.id}
                type="button"
                className={!hasUploadedImage && params.preset === g.id ? "pill active" : "pill"}
                onClick={() => {
                  onClearUpload();
                  onChange({
                    preset: g.id,
                    title: g.label,
                    use_heritage_palette: g.id === "kashmiri_medallion",
                  });
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="field-group">
          <label>Or Upload Any Image (PNG / JPG)</label>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFile}
            style={{ display: "none" }}
          />
          <div className="row-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => fileRef.current?.click()}
            >
              <Upload size={14} /> {hasUploadedImage ? "Replace Image" : "Upload Image"}
            </button>
            {hasUploadedImage && (
              <button type="button" className="btn-ghost" onClick={onClearUpload}>
                Clear
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="panel-card">
        <div className="panel-header">
          <Gauge size={15} />
          <h2>2. Quantization & Complexity (λ)</h2>
        </div>

        <div className="grid-2">
          <div className="field-group">
            <label>Width (knots, up to 512)</label>
            <input
              type="number"
              min={MIN_KNOTS}
              max={MAX_KNOTS}
              value={widthInput}
              onChange={(e) => {
                const raw = e.target.value;
                setWidthInput(raw);
                const parsed = parseInt(raw, 10);
                if (Number.isFinite(parsed) && parsed >= MIN_KNOTS && parsed <= MAX_KNOTS) {
                  onChange({ width_knots: parsed });
                }
              }}
              onBlur={() => commitDimension("width_knots", widthInput, setWidthInput)}
            />
          </div>
          <div className="field-group">
            <label>Height (knots, up to 512)</label>
            <input
              type="number"
              min={MIN_KNOTS}
              max={MAX_KNOTS}
              value={heightInput}
              onChange={(e) => {
                const raw = e.target.value;
                setHeightInput(raw);
                const parsed = parseInt(raw, 10);
                if (Number.isFinite(parsed) && parsed >= MIN_KNOTS && parsed <= MAX_KNOTS) {
                  onChange({ height_knots: parsed });
                }
              }}
              onBlur={() => commitDimension("height_knots", heightInput, setHeightInput)}
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="field-group">
            <label>Colors (K = {params.num_colors})</label>
            <input
              type="range"
              min={2}
              max={16}
              value={params.num_colors}
              onChange={(e) => onChange({ num_colors: Number(e.target.value) })}
            />
          </div>
          <div className="field-group">
            <label>Target KPSI ({params.kpsi}×{params.kpsi})</label>
            <input
              type="range"
              min={10}
              max={26}
              step={2}
              value={params.kpsi}
              onChange={(e) => onChange({ kpsi: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="field-group">
          <div className="label-row">
            <label>Complexity Penalty λ (Potts DP)</label>
            <span className="mono-badge">{params.lambda_transition.toFixed(0)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={400}
            step={5}
            value={params.lambda_transition}
            onChange={(e) => onChange({ lambda_transition: Number(e.target.value) })}
          />
          <p className="hint">
            λ=0 minimizes raw color error. Raising λ eliminates costly 1-knot switches in low-contrast regions.
          </p>
        </div>

        <div className="field-group">
          <label>Image Sampling Mode</label>
          <select
            value={params.resample_mode}
            onChange={(e) => onChange({ resample_mode: e.target.value as "crisp" | "area" })}
          >
            <option value="crisp">Crisp Edges (Seals, Logos, Text, Fractals)</option>
            <option value="area">Smooth Blend (Photographs)</option>
          </select>
        </div>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={params.use_heritage_palette}
            onChange={(e) => onChange({ use_heritage_palette: e.target.checked })}
          />
          <span>Snap to Kashmiri Heritage Dye Palette</span>
        </label>

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={params.compress_poras_petth}
            onChange={(e) => onChange({ compress_poras_petth: e.target.checked })}
          />
          <span>Compress identical rows (Poras-petth)</span>
        </label>
      </section>

      <section className="panel-card">
        <div className="panel-header">
          <h2>3. Loom & Craft Rules</h2>
        </div>

        <div className="grid-2">
          <div className="field-group">
            <label>Knot Type</label>
            <select
              value={params.knot_type}
              onChange={(e) => onChange({ knot_type: e.target.value as CompileImageParams["knot_type"] })}
            >
              <option value="senneh">Senneh (Persian)</option>
              <option value="ghiordes">Ghiordes (Turkish)</option>
            </select>
          </div>
          <div className="field-group">
            <label>Weft Mode</label>
            <select
              value={params.weft_mode}
              onChange={(e) => onChange({ weft_mode: e.target.value as CompileImageParams["weft_mode"] })}
            >
              <option value="double">Double Weft</option>
              <option value="single">Single Weft</option>
            </select>
          </div>
        </div>

        <div className="field-group">
          <label>Weaving Execution Order</label>
          <select
            value={params.execution_mode}
            onChange={(e) => onChange({ execution_mode: e.target.value as CompileImageParams["execution_mode"] })}
          >
            <option value="two_weaver_inward">Two Weavers (Outer Edges → Center)</option>
            <option value="single_ltr">Single Weaver (Left → Right)</option>
          </select>
        </div>

        <div className="grid-2">
          <div className="field-group">
            <label>Alch Width</label>
            <input
              type="number"
              min={5}
              max={40}
              value={params.alch_size}
              onChange={(e) => onChange({ alch_size: Math.max(5, Number(e.target.value) || 20) })}
            />
          </div>
          <div className="field-group">
            <label>Pile Height (mm)</label>
            <input
              type="number"
              min={2}
              max={20}
              step={0.5}
              value={params.pile_height_mm}
              onChange={(e) => onChange({ pile_height_mm: Math.max(2, Number(e.target.value) || 6) })}
            />
          </div>
        </div>

        <div className="grid-2">
          <div className="field-group">
            <label>Labor Profile</label>
            <select
              value={params.labor_preset}
              onChange={(e) => onChange({ labor_preset: e.target.value })}
            >
              <option value="trainee">1-Yr Trainee</option>
              <option value="artisan">Master Weaver</option>
              <option value="workshop_pair">2-Weaver Team</option>
            </select>
          </div>
          <div className="field-group">
            <label>Yarn Tex (g/km)</label>
            <input
              type="number"
              min={60}
              max={600}
              step={10}
              value={params.pile_yarn_tex}
              onChange={(e) => onChange({ pile_yarn_tex: Math.max(60, Number(e.target.value) || 220) })}
            />
          </div>
        </div>

        <div className="stack-actions">
          <button type="button" className="btn-primary" onClick={onCompile} disabled={loading}>
            {loading ? "Compiling Talim…" : "Compile Design → Talim & Loom"}
          </button>
          <button type="button" className="btn-secondary" onClick={onRunPareto} disabled={paretoLoading}>
            {paretoLoading ? "Sweeping KPSI…" : "Find Min Suitable KPSI (Pareto)"}
          </button>
        </div>
      </section>
    </aside>
  );
};
