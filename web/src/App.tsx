import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Play, Pause, SkipForward, RotateCcw, Volume2, VolumeX, StepForward } from "lucide-react";
import { compileImage, compileTalim, fetchPresets, runParetoSweep } from "./api";
import { AnalyticsPanel } from "./components/AnalyticsPanel";
import { ControlStudio } from "./components/ControlStudio";
import { Loom3DStage } from "./components/Loom3DStage";
import { MacroLoomCanvas } from "./components/MacroLoomCanvas";
import { MicroOperationView } from "./components/MicroOperationView";
import { TalimScrollPanel } from "./components/TalimScrollPanel";
import type {
  CompilationBundle,
  CompileImageParams,
  LoomPhase,
  PresetsResponse,
} from "./types";

const DEFAULT_PARAMS: CompileImageParams = {
  preset: "kashmiri_medallion",
  image_base64: null,
  title: "Kashmiri Toranj Medallion",
  width_knots: 48,
  height_knots: 48,
  kpsi: 18,
  alch_size: 20,
  knot_type: "senneh",
  weft_mode: "double",
  execution_mode: "two_weaver_inward",
  pile_height_mm: 6,
  num_colors: 5,
  lambda_transition: 25,
  compress_poras_petth: false,
  use_heritage_palette: true,
  labor_preset: "trainee",
  pile_yarn_tex: 220,
  run_pareto: true,
  resample_mode: "crisp",
};

export default function App() {
  const [presets, setPresets] = useState<PresetsResponse | null>(null);
  const [params, setParams] = useState<CompileImageParams>(DEFAULT_PARAMS);
  const [bundle, setBundle] = useState<CompilationBundle | null>(null);
  const [loading, setLoading] = useState(false);
  const [paretoLoading, setParetoLoading] = useState(false);
  const [dslError, setDslError] = useState<string | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [rightTab, setRightTab] = useState<"talim" | "analytics">("talim");
  const [stageMode, setStageMode] = useState<"3d" | "2d">("3d");

  // Loom playback state
  const [weaveRow, setWeaveRow] = useState(0);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [knotSubstep, setKnotSubstep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speedMode, setSpeedMode] = useState<"knot" | "fast" | "row">("fast");
  const [speakVachun, setSpeakVachun] = useState(false);

  const resetPlayback = useCallback(() => {
    setPlaying(false);
    setWeaveRow(0);
    setPhaseIdx(0);
    setKnotSubstep(0);
    setIsComplete(false);
  }, []);

  const handleCompileImage = useCallback(
    async (overrideParams?: CompileImageParams) => {
      const p = overrideParams || params;
      setLoading(true);
      setGlobalError(null);
      setDslError(null);
      try {
        const res = await compileImage(p);
        setBundle(res);
        resetPlayback();
      } catch (err) {
        setGlobalError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    },
    [params, resetPlayback]
  );

  useEffect(() => {
    fetchPresets()
      .then((res) => setPresets(res))
      .catch(() => {});
    handleCompileImage(DEFAULT_PARAMS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRunPareto = async () => {
    setParetoLoading(true);
    setGlobalError(null);
    try {
      const pareto = await runParetoSweep({
        preset: params.preset,
        image_base64: params.image_base64,
        physical_width_inches: params.width_knots / params.kpsi,
        physical_height_inches: params.height_knots / params.kpsi,
        num_colors: params.num_colors,
        lambda_transition: params.lambda_transition,
        use_heritage_palette: params.use_heritage_palette,
        labor_preset: params.labor_preset,
      });
      setBundle((prev) => (prev ? { ...prev, pareto } : prev));
      setRightTab("analytics");
    } catch (err) {
      setGlobalError(err instanceof Error ? err.message : String(err));
    } finally {
      setParetoLoading(false);
    }
  };

  const handleCompileDsl = async (dsl: string) => {
    setLoading(true);
    setDslError(null);
    try {
      const res = await compileTalim(dsl, params.labor_preset, params.pile_yarn_tex);
      setBundle(res);
      resetPlayback();
    } catch (err) {
      setDslError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const phases: LoomPhase[] = useMemo(() => {
    if (!bundle) return ["KNOTTING"];
    return bundle.spec.weft_mode === "double"
      ? ["KNOTTING", "WEFT_PASS_1", "WEFT_PASS_2", "BEAT_UP", "SHEAR"]
      : ["KNOTTING", "WEFT_PASS_1", "BEAT_UP", "SHEAR"];
  }, [bundle]);

  const currentPhase: LoomPhase = isComplete ? "COMPLETE" : phases[phaseIdx] || "KNOTTING";

  const totalSubsteps = useMemo(() => {
    if (!bundle) return 1;
    const W = bundle.spec.width_knots;
    return bundle.spec.execution_mode === "two_weaver_inward" && W >= 2
      ? Math.ceil(W / 2)
      : W;
  }, [bundle]);

  const stepKnot = useCallback(
    (knotStride = 1) => {
      if (!bundle || isComplete) return;
      const H = bundle.spec.height_knots;
      const curP = phases[phaseIdx];
      if (curP === "KNOTTING") {
        if (knotSubstep + knotStride < totalSubsteps) {
          setKnotSubstep((s) => s + knotStride);
        } else {
          setPhaseIdx(1);
          setKnotSubstep(0);
        }
      } else if (phaseIdx + 1 < phases.length) {
        setPhaseIdx((p) => p + 1);
      } else if (weaveRow + 1 < H) {
        setWeaveRow((r) => r + 1);
        setPhaseIdx(0);
        setKnotSubstep(0);
      } else {
        setIsComplete(true);
        setPlaying(false);
      }
    },
    [bundle, isComplete, phases, phaseIdx, knotSubstep, totalSubsteps, weaveRow]
  );

  const stepPhase = useCallback(() => {
    if (!bundle || isComplete) return;
    const H = bundle.spec.height_knots;
    if (phaseIdx + 1 < phases.length) {
      setPhaseIdx((p) => p + 1);
      setKnotSubstep(0);
    } else if (weaveRow + 1 < H) {
      setWeaveRow((r) => r + 1);
      setPhaseIdx(0);
      setKnotSubstep(0);
    } else {
      setIsComplete(true);
      setPlaying(false);
    }
  }, [bundle, isComplete, phaseIdx, phases.length, weaveRow]);

  const stepRow = useCallback(() => {
    if (!bundle || isComplete) return;
    const H = bundle.spec.height_knots;
    if (weaveRow + 1 < H) {
      setWeaveRow((r) => r + 1);
      setPhaseIdx(0);
      setKnotSubstep(0);
    } else {
      setIsComplete(true);
      setPlaying(false);
    }
  }, [bundle, isComplete, weaveRow]);

  const stepRun = useCallback(() => {
    if (!bundle || isComplete) return;
    const H = bundle.spec.height_knots;
    const W = bundle.spec.width_knots;
    const curP = phases[phaseIdx];
    if (curP !== "KNOTTING") {
      stepPhase();
      return;
    }
    const imgY = H - 1 - weaveRow;
    const matRow = bundle.knot_matrix[imgY];
    if (!matRow) return;

    // Advance past the current color run of the active primary column
    let activeCol = knotSubstep;
    if (bundle.spec.execution_mode === "two_weaver_inward" && W >= 2) {
      const mid = Math.floor(W / 2);
      activeCol = knotSubstep < mid ? knotSubstep : W - 1 - knotSubstep;
    }
    const curColor = matRow[activeCol];
    let advance = 1;
    if (bundle.spec.execution_mode === "two_weaver_inward" && W >= 2) {
      const mid = Math.floor(W / 2);
      if (knotSubstep < mid) {
        while (knotSubstep + advance < mid && matRow[knotSubstep + advance] === curColor) {
          advance++;
        }
      } else {
        while (
          knotSubstep + advance < totalSubsteps &&
          matRow[W - 1 - (knotSubstep + advance)] === curColor
        ) {
          advance++;
        }
      }
    } else {
      while (knotSubstep + advance < W && matRow[knotSubstep + advance] === curColor) {
        advance++;
      }
    }
    stepKnot(advance);
  }, [bundle, isComplete, phases, phaseIdx, weaveRow, knotSubstep, totalSubsteps, stepKnot, stepPhase]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        stepKnot(1);
      } else if (e.code === "Enter") {
        e.preventDefault();
        stepRun();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepKnot, stepRun]);

  useEffect(() => {
    if (!playing || !bundle || isComplete) return;
    const intervalMs = speedMode === "knot" ? 130 : speedMode === "fast" ? 32 : 120;
    const id = window.setInterval(() => {
      if (speedMode === "row") {
        stepRow();
      } else if (speedMode === "fast") {
        stepKnot(Math.max(1, Math.floor(totalSubsteps / 8)));
      } else {
        stepKnot(1);
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, bundle, isComplete, speedMode, stepKnot, stepRow, totalSubsteps]);

  // Oral Vachun speech synthesis when stepping into a new weave row
  useEffect(() => {
    if (!speakVachun || !bundle || isComplete || !("speechSynthesis" in window)) return;
    const chant = bundle.rows[weaveRow]?.full_chant;
    if (!chant) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(chant);
    utter.rate = 1.15;
    window.speechSynthesis.speak(utter);
  }, [speakVachun, weaveRow, bundle, isComplete]);

  const activeCols = useMemo(() => {
    if (!bundle || currentPhase !== "KNOTTING") return [];
    const H = bundle.spec.height_knots;
    const W = bundle.spec.width_knots;
    const imgY = H - 1 - weaveRow;
    const codes = bundle.palette.map((p) => p.code);
    const matRow = bundle.knot_matrix[imgY];
    if (!matRow) return [];

    if (bundle.spec.execution_mode === "two_weaver_inward" && W >= 2) {
      const mid = Math.floor(W / 2);
      const out: { col: number; weaver: "left" | "right" | "single"; colorCode: string }[] = [];
      if (knotSubstep < mid) {
        out.push({ col: knotSubstep, weaver: "left", colorCode: codes[matRow[knotSubstep]] });
      }
      const rightCol = W - 1 - knotSubstep;
      if (rightCol >= mid) {
        out.push({ col: rightCol, weaver: "right", colorCode: codes[matRow[rightCol]] });
      }
      return out;
    }
    return [{ col: knotSubstep, weaver: "single" as const, colorCode: codes[matRow[knotSubstep]] }];
  }, [bundle, currentPhase, weaveRow, knotSubstep]);

  const activeChant = bundle
    ? isComplete
      ? "Carpet complete — ready for final unmounting & shearing."
      : bundle.rows[weaveRow]?.full_chant || ""
    : "";

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">ت</span>
          <div>
            <h1>Kashmir Talim Loom Studio</h1>
            <span className="brand-sub">
              Complexity-Aware Carpet Raster Compiler & Closed-Loop Virtual Loom
            </span>
          </div>
        </div>

        {bundle && (
          <div className="playback-bar">
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => {
                if (isComplete) resetPlayback();
                setPlaying((p) => !p);
              }}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              {playing ? "Pause" : isComplete ? "Replay" : "Weave"}
            </button>
            <button type="button" className="btn-secondary btn-sm" onClick={() => stepKnot(1)} disabled={isComplete} title="Tie 1 knot (Spacebar)">
              <StepForward size={14} /> Knot
            </button>
            <button type="button" className="btn-secondary btn-sm" onClick={stepRun} disabled={isComplete} title="Complete current Talim color run (Enter)">
              +Run
            </button>
            <button type="button" className="btn-secondary btn-sm" onClick={stepPhase} disabled={isComplete}>
              <SkipForward size={14} /> Phase
            </button>
            <button type="button" className="btn-secondary btn-sm" onClick={stepRow} disabled={isComplete}>
              Row +1
            </button>
            <button type="button" className="btn-ghost btn-sm" onClick={resetPlayback} title="Reset loom to R1">
              <RotateCcw size={14} />
            </button>

            <select
              className="speed-select"
              value={speedMode}
              onChange={(e) => setSpeedMode(e.target.value as "knot" | "fast" | "row")}
              aria-label="Playback speed"
            >
              <option value="knot">1× Knot-by-Knot</option>
              <option value="fast">8× Fast Knotting</option>
              <option value="row">Row-by-Row</option>
            </select>

            <button
              type="button"
              className={speakVachun ? "btn-primary btn-sm" : "btn-ghost btn-sm"}
              onClick={() => {
                if (speakVachun && "speechSynthesis" in window) window.speechSynthesis.cancel();
                setSpeakVachun((s) => !s);
              }}
              title="Toggle spoken Vachun chant"
            >
              {speakVachun ? <Volume2 size={14} /> : <VolumeX size={14} />} Vachun
            </button>
          </div>
        )}
      </header>

      {globalError && <div className="error-banner global-err">{globalError}</div>}

      <main className="workspace-grid">
        <ControlStudio
          params={params}
          presets={presets}
          loading={loading}
          paretoLoading={paretoLoading}
          hasUploadedImage={Boolean(params.image_base64)}
          onChange={(patch) => setParams((prev) => ({ ...prev, ...patch }))}
          onUploadImage={(dataUrl, filename) => {
            const next = {
              ...params,
              image_base64: dataUrl,
              title: filename,
              use_heritage_palette: false,
            };
            setParams(next);
            handleCompileImage(next);
          }}
          onClearUpload={() => setParams((prev) => ({ ...prev, image_base64: null }))}
          onCompile={() => handleCompileImage()}
          onRunPareto={handleRunPareto}
        />

        <section className="center-stage">
          {bundle ? (
            <>
              <div className="summary-strip">
                <span><strong>N:</strong> {bundle.complexity.total_knots.toLocaleString()}</span>
                <span><strong>I:</strong> {bundle.complexity.instruction_count.toLocaleString()}</span>
                <span><strong>C = I/N:</strong> {bundle.complexity.complexity_index.toFixed(4)}</span>
                {bundle.reconstruction && (
                  <span><strong>ΔE2000:</strong> {bundle.reconstruction.mean_delta_e2000.toFixed(2)} (SSIM {bundle.reconstruction.ssim.toFixed(2)})</span>
                )}
                <span><strong>Est. Time:</strong> {bundle.labor.estimated_days.toFixed(1)} d</span>
                {bundle.pareto && (
                  <span className="pill-highlight">Min KPSI: {bundle.pareto.recommended_kpsi}×{bundle.pareto.recommended_kpsi}</span>
                )}
              </div>

              {stageMode === "3d" ? (
                <Loom3DStage
                  bundle={bundle}
                  weaveRow={weaveRow}
                  phase={currentPhase}
                  knotSubstep={knotSubstep}
                  rowData={bundle.rows[weaveRow]}
                  knotMatrixRow={bundle.knot_matrix[bundle.spec.height_knots - 1 - weaveRow]}
                  activeCols={activeCols}
                  palette={bundle.palette}
                  activeChant={activeChant}
                  playback={{
                    playing,
                    isComplete,
                    speakVachun,
                    onTogglePlay: () => {
                      if (isComplete) resetPlayback();
                      setPlaying((p) => !p);
                    },
                    onStepKnot: () => stepKnot(1),
                    onStepRun: stepRun,
                    onStepPhase: stepPhase,
                    onStepRow: stepRow,
                    onReset: resetPlayback,
                    onToggleVachun: () => {
                      if (speakVachun && "speechSynthesis" in window) {
                        window.speechSynthesis.cancel();
                      }
                      setSpeakVachun((s) => !s);
                    },
                  }}
                  onSeekRow={(r) => {
                    setIsComplete(false);
                    setWeaveRow(r);
                    setPhaseIdx(0);
                    setKnotSubstep(0);
                  }}
                  onSwitch2D={() => setStageMode("2d")}
                />
              ) : (
                <MacroLoomCanvas
                  bundle={bundle}
                  weaveRow={weaveRow}
                  phase={currentPhase}
                  knotSubstep={knotSubstep}
                  rowData={bundle.rows[weaveRow]}
                  knotMatrixRow={bundle.knot_matrix[bundle.spec.height_knots - 1 - weaveRow]}
                  activeCols={activeCols}
                  palette={bundle.palette}
                  activeChant={activeChant}
                  playback={{
                    playing,
                    isComplete,
                    speakVachun,
                    onTogglePlay: () => {
                      if (isComplete) resetPlayback();
                      setPlaying((p) => !p);
                    },
                    onStepKnot: () => stepKnot(1),
                    onStepRun: stepRun,
                    onStepPhase: stepPhase,
                    onStepRow: stepRow,
                    onReset: resetPlayback,
                    onToggleVachun: () => {
                      if (speakVachun && "speechSynthesis" in window) {
                        window.speechSynthesis.cancel();
                      }
                      setSpeakVachun((s) => !s);
                    },
                  }}
                  onSeekRow={(r) => {
                    setIsComplete(false);
                    setWeaveRow(r);
                    setPhaseIdx(0);
                    setKnotSubstep(0);
                  }}
                  onSwitch3D={() => setStageMode("3d")}
                />
              )}

              <MicroOperationView
                spec={bundle.spec}
                phase={currentPhase}
                weaveRow={weaveRow}
                knotSubstep={knotSubstep}
                rowData={bundle.rows[weaveRow]}
                knotMatrixRow={bundle.knot_matrix[bundle.spec.height_knots - 1 - weaveRow]}
                activeCols={activeCols}
                palette={bundle.palette}
                activeChant={activeChant}
              />
            </>
          ) : (
            <div className="panel-card loading-box">Initializing Kashmir Talim Loom…</div>
          )}
        </section>

        <section className="right-inspector panel-card">
          <div className="inspector-tabs">
            <button
              type="button"
              className={rightTab === "talim" ? "tab active" : "tab"}
              onClick={() => setRightTab("talim")}
            >
              Talim Scroll & Editor
            </button>
            <button
              type="button"
              className={rightTab === "analytics" ? "tab active" : "tab"}
              onClick={() => setRightTab("analytics")}
            >
              7-Output Analytics
            </button>
          </div>

          {bundle && rightTab === "talim" && (
            <TalimScrollPanel
              bundle={bundle}
              activeRow={isComplete ? bundle.spec.height_knots - 1 : weaveRow}
              dslError={dslError}
              compilingDsl={loading}
              onSelectRow={(r) => {
                setPlaying(false);
                setIsComplete(false);
                setWeaveRow(r);
                setPhaseIdx(0);
                setKnotSubstep(0);
              }}
              onCompileDsl={handleCompileDsl}
            />
          )}

          {bundle && rightTab === "analytics" && <AnalyticsPanel bundle={bundle} />}
        </section>
      </main>
    </div>
  );
}
