import React from "react";
import type { CompilationBundle } from "../types";

interface Props {
  bundle: CompilationBundle;
}

export const AnalyticsPanel: React.FC<Props> = ({ bundle }) => {
  const { complexity: c, materials: m, labor: l, reconstruction: rec, pareto } = bundle;

  return (
    <div className="analytics-inner">
      {/* 1. Complexity & Manufacturing Metrics */}
      <section className="metric-section">
        <h3>Instruction Complexity (C = I / N)</h3>
        <div className="kpi-grid">
          <div className="kpi-box">
            <span className="kpi-label">Total Knots (N)</span>
            <span className="kpi-val">{c.total_knots.toLocaleString()}</span>
          </div>
          <div className="kpi-box">
            <span className="kpi-label">Instructions (I)</span>
            <span className="kpi-val">{c.instruction_count.toLocaleString()}</span>
          </div>
          <div className="kpi-box accent">
            <span className="kpi-label">Complexity C = I/N</span>
            <span className="kpi-val">{c.complexity_index.toFixed(4)}</span>
          </div>
          <div className="kpi-box">
            <span className="kpi-label">1-Knot Speckles</span>
            <span className="kpi-val">{c.single_knot_runs.toLocaleString()}</span>
          </div>
          <div className="kpi-box">
            <span className="kpi-label">Mean Runs / Row</span>
            <span className="kpi-val">{c.mean_runs_per_row.toFixed(1)}</span>
          </div>
          <div className="kpi-box">
            <span className="kpi-label">Poras Savings</span>
            <span className="kpi-val">{(c.poras_savings_fraction * 100).toFixed(1)}%</span>
          </div>
        </div>
      </section>

      {/* 2. Reconstruction Fidelity & Visual Comparison */}
      {rec && (
        <section className="metric-section">
          <h3>Reconstruction Error & Visual Fidelity</h3>
          <div className="kpi-grid">
            <div className="kpi-box">
              <span className="kpi-label">Mean ΔE2000</span>
              <span className="kpi-val">{rec.mean_delta_e2000.toFixed(2)}</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">95th %ile ΔE</span>
              <span className="kpi-val">{rec.p95_delta_e2000.toFixed(2)}</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">SSIM</span>
              <span className="kpi-val">{rec.ssim.toFixed(3)}</span>
            </div>
            <div className="kpi-box">
              <span className="kpi-label">PSNR</span>
              <span className="kpi-val">{rec.psnr_db.toFixed(1)} dB</span>
            </div>
          </div>
          {bundle.target_data_url && (
            <div className="compare-thumbs">
              <figure>
                <img src={bundle.target_data_url} alt="Resampled Target" />
                <figcaption>Target @ {c.width}×{c.height}</figcaption>
              </figure>
              <figure>
                <img src={bundle.reconstructed_data_url} alt="Optimized Woven Raster" />
                <figcaption>Optimized Woven Matrix</figcaption>
              </figure>
            </div>
          )}
        </section>
      )}

      {/* 3. KPSI Pareto & Minimum Suitable Knot Density */}
      {pareto && pareto.points.length > 0 && (
        <section className="metric-section">
          <h3>Minimum Suitable Knot Density (KPSI Pareto)</h3>
          <div className="pareto-verdict">
            <span className="rec-badge">Recommended: {pareto.recommended_kpsi}×{pareto.recommended_kpsi} KPSI</span>
            <p className="hint">{pareto.rationale}</p>
          </div>
          <ParetoChart points={pareto.points} recommended={pareto.recommended_kpsi} />
        </section>
      )}

      {/* 4. Estimated Labour */}
      <section className="metric-section">
        <h3>Estimated Labour ({l.profile_name})</h3>
        <div className="kpi-grid">
          <div className="kpi-box">
            <span className="kpi-label">Knotting</span>
            <span className="kpi-val">{l.knotting_hours.toFixed(1)} h</span>
          </div>
          <div className="kpi-box">
            <span className="kpi-label">Color Switches</span>
            <span className="kpi-val">{l.color_switch_hours.toFixed(1)} h</span>
          </div>
          <div className="kpi-box">
            <span className="kpi-label">Weft/Beat/Shear</span>
            <span className="kpi-val">{l.weft_beat_shear_hours.toFixed(1)} h</span>
          </div>
          <div className="kpi-box accent">
            <span className="kpi-label">Est. Calendar Days</span>
            <span className="kpi-val">{l.estimated_days.toFixed(1)} d</span>
          </div>
        </div>
      </section>

      {/* 5. Color Distribution & Yarn Consumption */}
      <section className="metric-section">
        <h3>Colour Distribution & Yarn Consumption</h3>
        <p className="hint">
          Pile total: <strong>{m.total_pile_mass_g.toFixed(1)} g</strong> ({m.total_pile_length_m.toFixed(1)} m) •
          Warp: {m.warp_mass_g.toFixed(1)} g • Weft: {m.weft_mass_g.toFixed(1)} g
        </p>
        <div className="color-table-wrap">
          <table className="color-table">
            <thead>
              <tr>
                <th>Shade</th>
                <th>Diacritic</th>
                <th>Knots</th>
                <th>%</th>
                <th>Mass</th>
              </tr>
            </thead>
            <tbody>
              {m.per_color.map((u) => {
                const palEntry = bundle.palette.find((p) => p.code === u.code);
                return (
                  <tr key={u.code}>
                    <td>
                      <span className="swatch" style={{ background: u.hex }} />{" "}
                      <strong>{u.code}</strong>{" "}
                      <span className="muted">{u.kashmiri_name || u.name}</span>
                    </td>
                    <td className="mono-small">
                      {palEntry ? `${palEntry.diacritic.mark}:${palEntry.diacritic.position}` : ""}
                    </td>
                    <td>{u.knot_count.toLocaleString()}</td>
                    <td>{(u.fraction * 100).toFixed(1)}%</td>
                    <td>{u.estimated_mass_g.toFixed(1)} g</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

const ParetoChart: React.FC<{
  points: NonNullable<CompilationBundle["pareto"]>["points"];
  recommended: number;
}> = ({ points, recommended }) => {
  const w = 320;
  const h = 135;
  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 26;

  const minK = points[0].kpsi;
  const maxK = points[points.length - 1].kpsi;
  const xPos = (kpsi: number) =>
    padL + ((kpsi - minK) / Math.max(1, maxK - minK)) * (w - padL - padR);
  const yPosSsim = (ssim: number) =>
    padT + (1 - Math.min(1, Math.max(0, ssim))) * (h - padT - padB);

  const pathD = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"} ${xPos(p.kpsi).toFixed(1)} ${yPosSsim(p.ssim).toFixed(1)}`)
    .join(" ");

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="pareto-svg">
      <rect x="0" y="0" width={w} height={h} rx="6" fill="#faf5eb" stroke="#d5c6b0" />
      <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#9b856b" />
      <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#9b856b" />
      <text x={padL - 4} y={padT + 5} fontSize="8.5" textAnchor="end" fill="#5e4328">1.0</text>
      <text x={padL - 4} y={h - padB} fontSize="8.5" textAnchor="end" fill="#5e4328">0.0</text>
      <text x={11} y={(h - padB + padT) / 2} fontSize="8.5" textAnchor="middle" fill="#5e4328" transform={`rotate(-90, 11, ${(h - padB + padT) / 2})`}>
        SSIM
      </text>
      <path d={pathD} fill="none" stroke="#1d3566" strokeWidth="2.2" />
      {points.map((p) => {
        const cx = xPos(p.kpsi);
        const cy = yPosSsim(p.ssim);
        const isRec = p.kpsi === recommended;
        return (
          <g key={p.kpsi}>
            <circle
              cx={cx}
              cy={cy}
              r={isRec ? 5.2 : 3.4}
              fill={isRec ? "#a62626" : "#1d3566"}
              stroke="#fff"
              strokeWidth="1.2"
            >
              <title>{`${p.kpsi} KPSI: SSIM=${p.ssim.toFixed(3)}, ΔE=${p.mean_delta_e2000.toFixed(2)}, ${p.total_knots} knots, ${p.estimated_days.toFixed(1)} days`}</title>
            </circle>
            <text x={cx} y={h - 10} fontSize="8.5" textAnchor="middle" fill={isRec ? "#a62626" : "#5e4328"} fontWeight={isRec ? "700" : "400"}>
              {p.kpsi}
            </text>
          </g>
        );
      })}
    </svg>
  );
};
