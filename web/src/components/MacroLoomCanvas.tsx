import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Crosshair,
  Play,
  Pause,
  StepForward,
  SkipForward,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ColorEntry, CompilationBundle, CompiledRow, LoomPhase } from "../types";

export type LoomViewMode = "front_pile" | "back_nodes" | "error_heatmap";

interface PlaybackControls {
  playing: boolean;
  isComplete: boolean;
  speakVachun: boolean;
  onTogglePlay: () => void;
  onStepKnot: () => void;
  onStepRun: () => void;
  onStepPhase: () => void;
  onStepRow: () => void;
  onReset: () => void;
  onToggleVachun: () => void;
}

interface Props {
  bundle: CompilationBundle;
  weaveRow: number;
  phase: LoomPhase;
  knotSubstep: number;
  rowData?: CompiledRow;
  knotMatrixRow?: number[];
  activeCols: { col: number; weaver: "left" | "right" | "single"; colorCode: string }[];
  palette: ColorEntry[];
  activeChant: string;
  playback: PlaybackControls;
  onSeekRow: (row: number) => void;
  onSwitch3D?: () => void;
}

function heatRgb(de: number): [number, number, number] {
  const t = Math.min(1, Math.max(0, de / 20));
  return [
    Math.round(35 + 215 * t),
    Math.round(165 - 125 * t * t),
    Math.round(90 - 65 * t),
  ];
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16) || 0,
    parseInt(h.slice(2, 4), 16) || 0,
    parseInt(h.slice(4, 6), 16) || 0,
  ];
}

function getActiveRunSummary(
  row: number[] | undefined,
  col: number | undefined,
  alchSize: number,
  palette: ColorEntry[]
): string | null {
  if (!row || col === undefined || col < 0 || col >= row.length) return null;
  const c = row[col];
  let start = col;
  while (start > 0 && row[start - 1] === c) start--;
  let end = col;
  while (end + 1 < row.length && row[end + 1] === c) end++;
  const curEntry = palette[c];
  const runLen = end - start + 1;
  const knotInRun = col - start + 1;
  const alchIdx = Math.floor(col / alchSize) + 1;
  let nextTxt = "";
  if (end + 1 < row.length) {
    const nc = row[end + 1];
    let nEnd = end + 1;
    while (nEnd + 1 < row.length && row[nEnd + 1] === nc) nEnd++;
    const nextEntry = palette[nc];
    nextTxt = ` • Up next: ${nEnd - end} × ${nextEntry?.kashmiri_name || nextEntry?.name} [${nextEntry?.code}]`;
  }
  return `Tie ${runLen} × ${curEntry?.kashmiri_name || curEntry?.name} [${curEntry?.code}] (${knotInRun}/${runLen}) • Alch #${alchIdx}${nextTxt}`;
}

export const MacroLoomCanvas: React.FC<Props> = ({
  bundle,
  weaveRow,
  phase,
  knotSubstep,
  rowData,
  knotMatrixRow,
  activeCols,
  palette,
  activeChant,
  playback,
  onSeekRow,
  onSwitch3D,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; camCol: number; camRow: number } | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [canvasBox, setCanvasBox] = useState<{ w: number; h: number }>({ w: 540, h: 440 });
  const [viewMode, setViewMode] = useState<LoomViewMode>("front_pile");
  const [zoom, setZoom] = useState<number>(1.0);
  const [followWeaver, setFollowWeaver] = useState<boolean>(true);
  const [followTarget, setFollowTarget] = useState<"left" | "right">("left");

  const H = bundle.spec.height_knots;
  const W = bundle.spec.width_knots;
  const [camCol, setCamCol] = useState<number>(W / 2);
  const [camRow, setCamRow] = useState<number>(H / 2);

  // Measure canvas wrapper dynamically so both embedded & full-screen fill 100% cleanly
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width));
      const h = isFullscreen
        ? Math.max(320, Math.round(rect.height))
        : Math.max(360, Math.min(520, Math.round(rect.width * 0.80)));
      setCanvasBox((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen]);

  // Sync native browser Fullscreen exit (e.g., Escape) + CSS fallback Escape handler
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("fullscreenchange", onFsChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      stageRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen?.().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    setZoom(1.0);
    setCamCol(W / 2);
    setCamRow(H / 2);
  }, [W, H]);

  useEffect(() => {
    if (!followWeaver || zoom <= 1.01) return;
    const imgY = phase === "COMPLETE" ? 0 : H - 1 - weaveRow;
    let targetCol = W / 2;
    if (activeCols.length > 0) {
      const chosen =
        activeCols.find((a) => a.weaver === followTarget) || activeCols[0];
      targetCol = chosen.col + 0.5;
    } else if (bundle.spec.execution_mode === "two_weaver_inward") {
      targetCol = followTarget === "left" ? W * 0.25 : W * 0.75;
    }
    setCamCol(targetCol);
    setCamRow(imgY + 0.5);
  }, [followWeaver, followTarget, zoom, weaveRow, phase, activeCols, H, W, bundle.spec.execution_mode]);

  useEffect(() => {
    const off = offscreenRef.current || document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d");
    if (!octx) return;

    const imgData = octx.createImageData(W, H);
    const data = imgData.data;
    const rgbPalette = bundle.palette.map((p) => hexToRgb(p.hex));
    const mat = bundle.knot_matrix;
    const deMap = bundle.delta_e_map;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const idx = (y * W + x) * 4;
        if (viewMode === "error_heatmap" && deMap) {
          const [r, g, b] = heatRgb(deMap[y][x]);
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
        } else {
          const [r, g, b] = rgbPalette[mat[y][x]] || [200, 200, 200];
          const mul = viewMode === "back_nodes" ? 0.85 : 1.0;
          data[idx] = Math.round(r * mul);
          data[idx + 1] = Math.round(g * mul);
          data[idx + 2] = Math.round(b * mul);
        }
        data[idx + 3] = 255;
      }
    }
    octx.putImageData(imgData, 0, 0);
    offscreenRef.current = off;
  }, [bundle, viewMode, H, W]);

  const cssW = canvasBox.w;
  const cssH = canvasBox.h;
  const beamH = 16;
  const sidePostW = 14;
  const padX = 28;
  const padY = 24;
  const innerMaxW = Math.max(100, cssW - 2 * (padX + sidePostW));
  const innerMaxH = Math.max(100, cssH - 2 * (padY + beamH));
  const baseCell = Math.min(innerMaxW / W, innerMaxH / H);
  const cell = baseCell * zoom;

  const effCol = zoom <= 1.01 ? W / 2 : camCol;
  const effRow = zoom <= 1.01 ? H / 2 : camRow;
  const x0 = cssW / 2 - effCol * cell;
  const y0 = cssH / 2 - effRow * cell;
  const gridW = cell * W;
  const gridH = cell * H;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== cssW * dpr || canvas.height !== cssH * dpr) {
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = "#efe7d8";
    ctx.fillRect(0, 0, cssW, cssH);

    const cMin = Math.max(0, Math.floor(-x0 / cell) - 1);
    const cMax = Math.min(W - 1, Math.ceil((cssW - x0) / cell) + 1);
    const yMin = Math.max(0, Math.floor(-y0 / cell) - 1);
    const yMax = Math.min(H - 1, Math.ceil((cssH - y0) / cell) + 1);

    ctx.fillStyle = "#5c3b24";
    ctx.fillRect(x0 - sidePostW, y0 - beamH, sidePostW, gridH + 2 * beamH);
    ctx.fillRect(x0 + gridW, y0 - beamH, sidePostW, gridH + 2 * beamH);
    ctx.fillStyle = "#764c2e";
    ctx.fillRect(x0 - sidePostW - 4, y0 - beamH, gridW + 2 * sidePostW + 8, beamH);
    ctx.fillRect(x0 - sidePostW - 4, y0 + gridH, gridW + 2 * sidePostW + 8, beamH);

    ctx.fillStyle = "#faf6ee";
    ctx.fillRect(
      Math.max(0, x0),
      Math.max(0, y0),
      Math.min(cssW, x0 + gridW) - Math.max(0, x0),
      Math.min(cssH, y0 + gridH) - Math.max(0, y0)
    );

    if (cell >= 9) {
      for (let c = cMin; c <= cMax; c++) {
        const cx = x0 + c * cell;
        const wA = cx + cell * 0.30;
        const wB = cx + cell * 0.70;
        ctx.strokeStyle = "#cbb89d";
        ctx.lineWidth = Math.max(1.2, Math.min(3.2, cell * 0.11));
        ctx.beginPath();
        ctx.moveTo(wA, Math.max(0, y0));
        ctx.lineTo(wA, Math.min(cssH, y0 + gridH));
        ctx.moveTo(wB, Math.max(0, y0));
        ctx.lineTo(wB, Math.min(cssH, y0 + gridH));
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = "rgba(130, 108, 84, 0.35)";
      ctx.lineWidth = 1;
      const warpStep = cell >= 4 ? 1 : Math.max(1, Math.floor(4 / Math.max(cell, 0.4)));
      for (let c = cMin; c <= cMax; c += warpStep) {
        const wx = x0 + (c + 0.5) * cell;
        ctx.beginPath();
        ctx.moveTo(wx, Math.max(0, y0));
        ctx.lineTo(wx, Math.min(cssH, y0 + gridH));
        ctx.stroke();
      }
    }

    const alch = bundle.spec.alch_size;
    ctx.strokeStyle = "rgba(142, 46, 34, 0.45)";
    ctx.lineWidth = cell >= 9 ? 1.5 : 1;
    ctx.setLineDash([3, 3]);
    for (let c = alch; c < W; c += alch) {
      if (c < cMin || c > cMax) continue;
      const ax = x0 + c * cell;
      ctx.beginPath();
      ctx.moveTo(ax, Math.max(0, y0 - 4));
      ctx.lineTo(ax, Math.min(cssH, y0 + gridH + 4));
      ctx.stroke();
    }
    ctx.setLineDash([]);

    const isComplete = phase === "COMPLETE";
    const mid = Math.floor(W / 2);
    const isActiveRowColDone = (c: number) => {
      if (isComplete || phase !== "KNOTTING") return true;
      if (bundle.spec.execution_mode === "two_weaver_inward" && W >= 2) {
        const leftEnd = Math.min(knotSubstep + 1, mid);
        const rightStart = W - Math.min(knotSubstep + 1, W - mid);
        return c < leftEnd || c >= rightStart;
      }
      return c <= knotSubstep;
    };

    const hexes = bundle.palette.map((p) => p.hex);
    const mat = bundle.knot_matrix;
    const deMap = bundle.delta_e_map;

    if (cell < 5 && offscreenRef.current) {
      ctx.imageSmoothingEnabled = false;
      const completedRows = isComplete ? H : weaveRow;
      if (completedRows > 0) {
        const srcY = H - completedRows;
        const dstY = y0 + srcY * cell;
        ctx.drawImage(
          offscreenRef.current,
          0,
          srcY,
          W,
          completedRows,
          x0,
          dstY,
          gridW,
          completedRows * cell
        );
      }
      if (!isComplete) {
        const imgY = H - 1 - weaveRow;
        const py = y0 + imgY * cell;
        for (let c = cMin; c <= cMax; c++) {
          if (!isActiveRowColDone(c)) continue;
          const px = x0 + c * cell;
          ctx.fillStyle =
            viewMode === "error_heatmap" && deMap
              ? `rgb(${heatRgb(deMap[imgY][c]).join(",")})`
              : hexes[mat[imgY][c]] || "#ccc";
          ctx.fillRect(px, py, Math.max(1, cell + 0.3), Math.max(1, cell + 0.3));
        }
      }
    } else {
      const minImgY = isComplete ? 0 : Math.max(0, H - 1 - weaveRow);
      const loopStartY = Math.max(yMin, minImgY);
      const drawKnotLoops = cell >= 12 && viewMode !== "error_heatmap";

      for (let imgY = loopStartY; imgY <= yMax; imgY++) {
        const w = H - 1 - imgY;
        const py = y0 + imgY * cell;
        for (let c = cMin; c <= cMax; c++) {
          if (!isComplete && w === weaveRow && !isActiveRowColDone(c)) continue;
          const px = x0 + c * cell;
          const colorIdx = mat[imgY][c];

          if (viewMode === "error_heatmap" && deMap) {
            ctx.fillStyle = `rgb(${heatRgb(deMap[imgY][c]).join(",")})`;
            ctx.fillRect(px, py, cell + 0.25, cell + 0.25);
            continue;
          }

          const colorHex = hexes[colorIdx] || "#ccc";
          if (drawKnotLoops) {
            ctx.fillStyle = colorHex;
            ctx.globalAlpha = 0.24;
            ctx.fillRect(px + 0.5, py + 0.5, cell - 1, cell - 1);
            ctx.globalAlpha = 1.0;

            if (viewMode === "back_nodes") {
              ctx.fillStyle = "#d9c6a7";
              ctx.fillRect(px + 1, py + cell * 0.72, cell - 2, cell * 0.18);
              ctx.fillStyle = colorHex;
              ctx.beginPath();
              ctx.arc(px + cell * 0.31, py + cell * 0.44, cell * 0.16, 0, Math.PI * 2);
              if (bundle.spec.knot_type === "ghiordes") {
                ctx.arc(px + cell * 0.69, py + cell * 0.44, cell * 0.16, 0, Math.PI * 2);
              }
              ctx.fill();
            } else if (bundle.spec.knot_type === "senneh") {
              ctx.strokeStyle = colorHex;
              ctx.lineWidth = Math.max(2, cell * 0.22);
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.arc(px + cell * 0.32, py + cell * 0.44, cell * 0.19, 0.2, Math.PI * 1.85);
              ctx.moveTo(px + cell * 0.46, py + cell * 0.50);
              ctx.lineTo(px + cell * 0.72, py + cell * 0.38);
              ctx.lineTo(px + cell * 0.64, py + cell * 0.76);
              ctx.moveTo(px + cell * 0.32, py + cell * 0.60);
              ctx.lineTo(px + cell * 0.36, py + cell * 0.80);
              ctx.stroke();
            } else {
              ctx.strokeStyle = colorHex;
              ctx.lineWidth = Math.max(2, cell * 0.22);
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(px + cell * 0.42, py + cell * 0.78);
              ctx.lineTo(px + cell * 0.24, py + cell * 0.38);
              ctx.lineTo(px + cell * 0.76, py + cell * 0.38);
              ctx.lineTo(px + cell * 0.58, py + cell * 0.78);
              ctx.stroke();
            }

            ctx.strokeStyle = "rgba(60,42,26,0.14)";
            ctx.lineWidth = 0.75;
            ctx.strokeRect(px, py, cell, cell);
          } else {
            ctx.fillStyle = colorHex;
            ctx.fillRect(px, py, cell + 0.25, cell + 0.25);
            if (viewMode === "back_nodes") {
              ctx.fillStyle = "rgba(0,0,0,0.22)";
              ctx.fillRect(px, py + cell * 0.72, cell, cell * 0.25);
            } else {
              ctx.fillStyle = "rgba(0,0,0,0.10)";
              ctx.fillRect(px, py + cell - 1, cell, 1);
            }
          }
        }
      }
    }

    if (!isComplete) {
      const activeY = y0 + (H - 1 - weaveRow) * cell;
      ctx.strokeStyle = "#8e2e22";
      ctx.lineWidth = cell >= 10 ? 2 : 1.4;
      ctx.strokeRect(x0 - 1, activeY - 0.5, gridW + 2, Math.max(2, cell + 1));

      if (phase === "WEFT_PASS_1" || phase === "WEFT_PASS_2") {
        ctx.strokeStyle = phase === "WEFT_PASS_1" ? "#c29b61" : "#2f4b7c";
        ctx.lineWidth = phase === "WEFT_PASS_1" ? Math.max(2, cell * 0.32) : Math.max(1.5, cell * 0.18);
        ctx.beginPath();
        ctx.moveTo(Math.max(0, x0), activeY + cell * 0.76);
        ctx.lineTo(Math.min(cssW, x0 + gridW), activeY + cell * 0.76);
        ctx.stroke();
      } else if (phase === "BEAT_UP") {
        ctx.fillStyle = "rgba(42, 31, 24, 0.85)";
        ctx.fillRect(Math.max(0, x0 - 2), activeY - Math.max(5, cell * 0.25), Math.min(cssW, gridW + 4), Math.max(4, cell * 0.22));
      } else if (phase === "SHEAR") {
        ctx.strokeStyle = "#c43e2c";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(Math.max(0, x0 - 4), activeY + cell * 0.45);
        ctx.lineTo(Math.min(cssW, x0 + gridW + 4), activeY + cell * 0.45);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      for (const ac of activeCols) {
        const cx = x0 + (ac.col + 0.5) * cell;
        if (cell >= 10) {
          ctx.strokeStyle = ac.weaver === "right" ? "#1d3566" : "#a62626";
          ctx.lineWidth = 2.2;
          ctx.strokeRect(x0 + ac.col * cell + 1, activeY + 1, cell - 2, cell - 2);
        }
        ctx.fillStyle = ac.weaver === "right" ? "#1d3566" : "#a62626";
        ctx.beginPath();
        ctx.moveTo(cx, activeY - 2);
        ctx.lineTo(cx - 5, activeY - 10);
        ctx.lineTo(cx + 5, activeY - 10);
        ctx.closePath();
        ctx.fill();
      }
    }

    if (bundle.spec.execution_mode === "two_weaver_inward" && W >= 2) {
      const mx = x0 + Math.floor(W / 2) * cell;
      ctx.strokeStyle = "rgba(29, 53, 102, 0.45)";
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(mx, Math.max(0, y0 - 8));
      ctx.lineTo(mx, Math.min(cssH, y0 + gridH + 8));
      ctx.stroke();
      ctx.setLineDash([]);
    }

    if (cell >= 11) {
      ctx.fillStyle = "rgba(37, 27, 20, 0.82)";
      ctx.fillRect(0, 0, cssW, 20);
      ctx.fillStyle = "#f6efe3";
      ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
      ctx.textAlign = "center";
      const stepLabel = cell >= 22 ? 1 : 5;
      for (let c = cMin; c <= cMax; c++) {
        if ((c + 1) % stepLabel === 0 || c === 0) {
          const lx = x0 + (c + 0.5) * cell;
          if (lx > 18 && lx < cssW - 18) {
            ctx.fillText(`${c + 1}`, lx, 13.5);
          }
        }
      }
      if (!isComplete) {
        ctx.fillStyle = "rgba(142, 46, 34, 0.90)";
        ctx.fillRect(4, cssH - 22, 146, 18);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "left";
        ctx.fillText(`Active Row R${weaveRow + 1} (${Math.round(zoom * 10) / 10}×)`, 9, cssH - 9);
      }
    }
  }, [bundle, weaveRow, phase, knotSubstep, activeCols, viewMode, H, W, zoom, x0, y0, cell, gridW, gridH, cssW, cssH]);

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * cssW;
    const my = ((e.clientY - rect.top) / rect.height) * cssH;
    const colUnder = (mx - x0) / cell;
    const rowUnder = (my - y0) / cell;

    const factor = e.deltaY < 0 ? 1.25 : 0.8;
    const nextZoom = Math.max(1.0, Math.min(32.0, zoom * factor));
    const nextCell = baseCell * nextZoom;
    setZoom(nextZoom);
    if (nextZoom <= 1.01) {
      setCamCol(W / 2);
      setCamRow(H / 2);
    } else {
      setFollowWeaver(false);
      setCamCol(Math.max(0, Math.min(W, colUnder - (mx - cssW / 2) / nextCell)));
      setCamRow(Math.max(0, Math.min(H, rowUnder - (my - cssH / 2) / nextCell)));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (zoom <= 1.01) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setFollowWeaver(false);
    dragRef.current = { x: e.clientX, y: e.clientY, camCol: effCol, camRow: effRow };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = cssW / rect.width;
    const scaleY = cssH / rect.height;
    const dxKnots = ((e.clientX - dragRef.current.x) * scaleX) / cell;
    const dyKnots = ((e.clientY - dragRef.current.y) * scaleY) / cell;
    setCamCol(Math.max(0, Math.min(W, dragRef.current.camCol - dxKnots)));
    setCamRow(Math.max(0, Math.min(H, dragRef.current.camRow - dyKnots)));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const microPresetZoom = Math.max(4.0, Math.min(28.0, 22.0 / baseCell));
  const primary = activeCols[0];
  const runSummary = useMemo(
    () =>
      phase === "KNOTTING"
        ? getActiveRunSummary(knotMatrixRow, primary?.col, bundle.spec.alch_size, palette)
        : activeChant,
    [phase, knotMatrixRow, primary, bundle.spec.alch_size, palette, activeChant]
  );

  return (
    <div
      ref={stageRef}
      className={isFullscreen ? "panel-card loom-stage-card fullscreen" : "panel-card loom-stage-card"}
    >
      <div className="loom-toolbar">
        <div>
          <h2>Virtual Loom ({W}×{H} knots)</h2>
          <span className="sub-caption">
            Wheel/Drag to zoom from whole carpet to individual warp pairs • Alch={bundle.spec.alch_size}
          </span>
        </div>

        <div className="row-actions" style={{ flexWrap: "wrap" }}>
          <div className="segmented">
            <button
              type="button"
              className={viewMode === "front_pile" ? "seg active" : "seg"}
              onClick={() => setViewMode("front_pile")}
            >
              Front Pile
            </button>
            <button
              type="button"
              className={viewMode === "back_nodes" ? "seg active" : "seg"}
              onClick={() => setViewMode("back_nodes")}
            >
              Back Nodes
            </button>
            {bundle.delta_e_map && (
              <button
                type="button"
                className={viewMode === "error_heatmap" ? "seg active" : "seg"}
                onClick={() => setViewMode("error_heatmap")}
              >
                ΔE Error
              </button>
            )}
          </div>

          {onSwitch3D && (
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={onSwitch3D}
              title="Return to 3D Kashmiri Loom"
            >
              3D Real Loom
            </button>
          )}
          <button
            type="button"
            className={isFullscreen ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
            onClick={toggleFullscreen}
            title={isFullscreen ? "Exit Full Screen (Esc)" : "Open Loom in Full Screen"}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            {isFullscreen ? "Exit Full Screen" : "Full Screen"}
          </button>
        </div>
      </div>

      <div className="zoom-controls-bar">
        <div className="row-actions" style={{ flexWrap: "wrap" }}>
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => setZoom((z) => Math.max(1.0, z / 1.4))}
            disabled={zoom <= 1.01}
            title="Zoom out"
          >
            <ZoomOut size={13} />
          </button>
          <span className="mono-badge">{zoom.toFixed(1)}× ({cell.toFixed(1)}px/knot)</span>
          <button
            type="button"
            className="btn-secondary btn-sm"
            onClick={() => setZoom((z) => Math.min(32.0, z * 1.4))}
            title="Zoom in to micro warp pairs"
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            className={zoom > 2 ? "btn-primary btn-sm" : "btn-secondary btn-sm"}
            onClick={() => {
              setZoom(microPresetZoom);
              setFollowWeaver(true);
            }}
            title="Zoom directly to individual warp threads & follow active weaver"
          >
            <Crosshair size={13} /> Micro Zoom
          </button>
          <button
            type="button"
            className="btn-ghost btn-sm"
            onClick={() => {
              setZoom(1.0);
              setCamCol(W / 2);
              setCamRow(H / 2);
            }}
            title="Fit full loom"
          >
            Fit
          </button>
        </div>

        <div className="row-actions" style={{ flexWrap: "wrap" }}>
          <label className="checkbox-row" style={{ marginBottom: 0 }}>
            <input
              type="checkbox"
              checked={followWeaver}
              onChange={(e) => setFollowWeaver(e.target.checked)}
            />
            <span>Follow Weaver</span>
          </label>
          {bundle.spec.execution_mode === "two_weaver_inward" && followWeaver && (
            <select
              className="mini-select"
              value={followTarget}
              onChange={(e) => setFollowTarget(e.target.value as "left" | "right")}
              aria-label="Follow weaver side"
            >
              <option value="left">Left (L→R)</option>
              <option value="right">Right (R→L)</option>
            </select>
          )}

          {isFullscreen && (
            <div className="fs-playback-inline">
              <button type="button" className="btn-primary btn-sm" onClick={playback.onTogglePlay}>
                {playback.playing ? <Pause size={13} /> : <Play size={13} />}
                {playback.playing ? "Pause" : playback.isComplete ? "Replay" : "Weave"}
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepKnot} disabled={playback.isComplete}>
                <StepForward size={13} /> Knot
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepRun} disabled={playback.isComplete}>
                +Run
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepPhase} disabled={playback.isComplete}>
                <SkipForward size={13} /> Phase
              </button>
              <button type="button" className="btn-secondary btn-sm" onClick={playback.onStepRow} disabled={playback.isComplete}>
                Row +1
              </button>
              <button type="button" className="btn-ghost btn-sm" onClick={playback.onReset} title="Reset">
                <RotateCcw size={13} />
              </button>
              <button
                type="button"
                className={playback.speakVachun ? "btn-primary btn-sm" : "btn-ghost btn-sm"}
                onClick={playback.onToggleVachun}
              >
                {playback.speakVachun ? <Volume2 size={13} /> : <VolumeX size={13} />}
              </button>
            </div>
          )}
        </div>
      </div>

      <div ref={wrapRef} className={isFullscreen ? "canvas-wrap fullscreen-wrap" : "canvas-wrap"}>
        <canvas
          ref={canvasRef}
          className="loom-canvas"
          style={{
            width: `${cssW}px`,
            height: `${cssH}px`,
            cursor: zoom > 1.01 ? "grab" : "zoom-in",
          }}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        />
      </div>

      <div className="scrub-bar">
        <span className="mono-small">R1 (Bottom)</span>
        <input
          type="range"
          min={0}
          max={Math.max(0, H - 1)}
          value={Math.min(weaveRow, H - 1)}
          onChange={(e) => onSeekRow(Number(e.target.value))}
        />
        <span className="mono-small">R{H} (Top)</span>
      </div>

      {isFullscreen && (
        <div className="fs-instruction-footer">
          <div className="fs-inst-text">
            <span className="mono-badge">R{weaveRow + 1} • {phase}</span>
            <span>{runSummary}</span>
          </div>
          {rowData && (
            <div
              className="fs-kud-strip kud-svg-slot"
              dangerouslySetInnerHTML={{ __html: rowData.row_svg }}
            />
          )}
        </div>
      )}
    </div>
  );
};
