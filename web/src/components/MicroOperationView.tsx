import React, { useMemo } from "react";
import type { CarpetSpec, ColorEntry, CompiledRow, LoomPhase } from "../types";

interface Props {
  spec: CarpetSpec;
  phase: LoomPhase;
  weaveRow: number;
  knotSubstep: number;
  rowData?: CompiledRow;
  knotMatrixRow?: number[];
  activeCols: { col: number; weaver: "left" | "right" | "single"; colorCode: string }[];
  palette: ColorEntry[];
  activeChant: string;
}

const PHASE_LABELS: Record<LoomPhase, string> = {
  KNOTTING: "Step 1 — Tying Pile Knot",
  WEFT_PASS_1: "Step 2 — Cushioning Weft Shot (Thick)",
  WEFT_PASS_2: "Step 3 — Locking Weft Shot (Thin)",
  BEAT_UP: "Step 4 — Dast-e-Panja Comb Beat-Up",
  SHEAR: "Step 5 — Meqraz Pile Trimming",
  COMPLETE: "Carpet Complete",
};

interface RunProgressInfo {
  runColorIdx: number;
  runLength: number;
  knotIndexInRun: number;
  alchIndex: number;
  colInAlch: number;
  nextColorIdx: number | null;
  nextRunLength: number | null;
}

function getRunProgress(row: number[], col: number, alchSize: number): RunProgressInfo | null {
  if (!row || col < 0 || col >= row.length) return null;
  const c = row[col];
  let start = col;
  while (start > 0 && row[start - 1] === c) start--;
  let end = col;
  while (end + 1 < row.length && row[end + 1] === c) end++;

  let nextColorIdx: number | null = null;
  let nextRunLength: number | null = null;
  if (end + 1 < row.length) {
    nextColorIdx = row[end + 1];
    let nEnd = end + 1;
    while (nEnd + 1 < row.length && row[nEnd + 1] === nextColorIdx) nEnd++;
    nextRunLength = nEnd - (end + 1) + 1;
  }

  return {
    runColorIdx: c,
    runLength: end - start + 1,
    knotIndexInRun: col - start + 1,
    alchIndex: Math.floor(col / alchSize) + 1,
    colInAlch: (col % alchSize) + 1,
    nextColorIdx,
    nextRunLength,
  };
}

export const MicroOperationView: React.FC<Props> = ({
  spec,
  phase,
  weaveRow,
  rowData,
  knotMatrixRow,
  activeCols,
  palette,
  activeChant,
}) => {
  const primary = activeCols[0];
  const colorEntry = primary
    ? palette.find((p) => p.code === primary.colorCode) || palette[0]
    : palette[0];
  const yarnHex = colorEntry?.hex || "#a62626";

  const runProgress = useMemo(() => {
    if (phase !== "KNOTTING" || !primary || !knotMatrixRow) return null;
    return getRunProgress(knotMatrixRow, primary.col, spec.alch_size);
  }, [phase, primary, knotMatrixRow, spec.alch_size]);

  const nextColor =
    runProgress?.nextColorIdx !== null && runProgress?.nextColorIdx !== undefined
      ? palette[runProgress.nextColorIdx]
      : null;

  return (
    <div className="panel-card micro-card">
      <div className="micro-header">
        <div>
          <h2>Follow-Along Instruction HUD: {PHASE_LABELS[phase]}</h2>
          <span className="sub-caption">
            Row R{weaveRow + 1} • {spec.knot_type === "senneh" ? "Persian Senneh Knot" : "Turkish Ghiordes Knot"} • {spec.weft_mode === "double" ? "Double Weft" : "Single Weft"}
          </span>
        </div>
        {primary && phase === "KNOTTING" && (
          <div className="active-knot-badge">
            <span className="swatch" style={{ background: yarnHex }} />
            <span>
              Col {primary.col + 1} • Alch {Math.floor(primary.col / spec.alch_size) + 1} •{" "}
              {colorEntry?.kashmiri_name || colorEntry?.name} [{primary.colorCode}]
            </span>
          </div>
        )}
      </div>

      {phase === "KNOTTING" && runProgress && (
        <div className="follow-hud">
          <div className="follow-hud-main">
            <span className="swatch-lg" style={{ background: yarnHex }} />
            <div>
              <div className="follow-title">
                Tie <strong>{runProgress.runLength} × {colorEntry?.kashmiri_name || colorEntry?.name}</strong>{" "}
                <span className="mono-badge">{colorEntry?.code}</span>
                <span className="mono-badge" style={{ marginLeft: 6 }}>
                  Knot {runProgress.knotIndexInRun} / {runProgress.runLength}
                </span>
              </div>
              <div className="follow-sub">
                Alch #{runProgress.alchIndex} (warp pair {runProgress.colInAlch}/{spec.alch_size})
                {nextColor && runProgress.nextRunLength ? (
                  <span>
                    {" "}• Up next: <strong>{runProgress.nextRunLength} × {nextColor.kashmiri_name || nextColor.name} [{nextColor.code}]</strong>
                  </span>
                ) : (
                  <span> • Final run before row weft</span>
                )}
              </div>
            </div>
          </div>
          <div className="run-progress-track">
            <div
              className="run-progress-fill"
              style={{
                width: `${(runProgress.knotIndexInRun / runProgress.runLength) * 100}%`,
                background: yarnHex,
              }}
            />
          </div>
        </div>
      )}

      <div className="micro-body">
        <div className="micro-grid-split">
          <svg viewBox="0 0 360 138" className="micro-svg" role="img" aria-label="Micro loom operation">
            <rect x="0" y="0" width="360" height="138" rx="8" fill="#fbf7ef" stroke="#d5c6b0" />

            <rect x="30" y="106" width="300" height="22" rx="4" fill="#d9c6a7" stroke="#9d8360" />
            <text x="180" y="121" textAnchor="middle" fontSize="10" fill="#4f3a25" fontFamily="monospace">
              Previously Beaten Row (Fell Line)
            </text>

            <line x1="140" y1="14" x2="140" y2="110" stroke="#cbb89d" strokeWidth="7" strokeLinecap="round" />
            <line x1="220" y1="14" x2="220" y2="110" stroke="#cbb89d" strokeWidth="7" strokeLinecap="round" />
            <text x="140" y="12" textAnchor="middle" fontSize="9.5" fill="#6b5139">Warp A</text>
            <text x="220" y="12" textAnchor="middle" fontSize="9.5" fill="#6b5139">Warp B</text>

            {phase === "KNOTTING" && spec.knot_type === "senneh" && (
              <g>
                <path
                  d="M 118 48 C 118 74, 160 76, 160 62 C 160 48, 122 48, 122 68 C 122 86, 238 86, 238 66 C 238 52, 204 50, 182 82"
                  fill="none"
                  stroke={yarnHex}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                />
                <line x1="182" y1="82" x2="180" y2="100" stroke={yarnHex} strokeWidth="7.5" strokeLinecap="round" />
                <line x1="118" y1="48" x2="105" y2="86" stroke={yarnHex} strokeWidth="7.5" strokeLinecap="round" />
                <text x="262" y="42" fontSize="10" fill="#4f3a25">Asymmetrical loop:</text>
                <text x="262" y="56" fontSize="10" fill="#4f3a25">encircles Warp A,</text>
                <text x="262" y="70" fontSize="10" fill="#4f3a25">passes behind B</text>
              </g>
            )}

            {phase === "KNOTTING" && spec.knot_type === "ghiordes" && (
              <g>
                <path
                  d="M 172 90 L 122 62 C 122 44, 158 44, 158 62 L 202 62 C 202 44, 238 44, 238 62 L 188 90"
                  fill="none"
                  stroke={yarnHex}
                  strokeWidth="7.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="262" y="42" fontSize="10" fill="#4f3a25">Symmetrical collar:</text>
                <text x="262" y="56" fontSize="10" fill="#4f3a25">both ends emerge</text>
                <text x="262" y="70" fontSize="10" fill="#4f3a25">between A & B</text>
              </g>
            )}

            {(phase === "WEFT_PASS_1" || phase === "WEFT_PASS_2") && (
              <g>
                <path
                  d="M 35 78 Q 90 60, 140 78 T 220 78 T 325 78"
                  fill="none"
                  stroke={phase === "WEFT_PASS_1" ? "#b38b59" : "#2f4b7c"}
                  strokeWidth={phase === "WEFT_PASS_1" ? "8" : "4.5"}
                  strokeLinecap="round"
                />
                <text x="180" y="44" textAnchor="middle" fontSize="11" fill="#2a1f18" fontWeight="600">
                  {phase === "WEFT_PASS_1"
                    ? "Weft 1 (Thick/Slack): Cushions knot row"
                    : "Weft 2 (Thin/Taut): Locks & staggers warps"}
                </text>
              </g>
            )}

            {phase === "BEAT_UP" && (
              <g>
                <rect x="95" y="24" width="170" height="15" rx="3" fill="#3a3532" />
                {[110, 128, 146, 164, 182, 200, 218, 236, 250].map((tx) => (
                  <rect key={tx} x={tx} y="39" width="5" height="30" rx="1.5" fill="#59524d" />
                ))}
                <path d="M 180 72 L 180 88 M 173 82 L 180 90 L 187 82" stroke="#8e2e22" strokeWidth="2.4" fill="none" />
                <text x="180" y="100" textAnchor="middle" fontSize="10" fill="#8e2e22" fontWeight="600">
                  Dast-e-Panja beating knots + weft onto fell line
                </text>
              </g>
            )}

            {phase === "SHEAR" && (
              <g>
                {[120, 145, 175, 205, 235].map((tx) => (
                  <line key={tx} x1={tx} y1="58" x2={tx} y2="104" stroke={yarnHex} strokeWidth="6" strokeLinecap="round" />
                ))}
                <line x1="65" y1="62" x2="295" y2="62" stroke="#8e2e22" strokeWidth="2" strokeDasharray="5,3" />
                <text x="180" y="42" textAnchor="middle" fontSize="11" fill="#8e2e22" fontWeight="600">
                  Meqraz Shears — Trimming pile to {spec.pile_height_mm} mm
                </text>
              </g>
            )}

            {phase === "COMPLETE" && (
              <text x="180" y="68" textAnchor="middle" fontSize="13" fill="#1e6b43" fontWeight="600">
                All {spec.height_knots} rows woven & trimmed!
              </text>
            )}
          </svg>

          {rowData && (
            <div className="active-row-kud-strip">
              <span className="mono-small">Active Talim Strip (R{weaveRow + 1}):</span>
              <div
                className="kud-svg-slot"
                dangerouslySetInnerHTML={{ __html: rowData.row_svg }}
              />
            </div>
          )}
        </div>

        <div className="chant-banner">
          <span className="chant-label">Vachun Callout:</span>
          <span className="chant-text">{activeChant}</span>
        </div>
      </div>
    </div>
  );
};
