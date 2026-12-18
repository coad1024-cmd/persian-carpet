import React, { useEffect, useRef, useState } from "react";
import { Download, Play, BookOpen, Code2, Volume2 } from "lucide-react";
import type { CompilationBundle } from "../types";

type TalimViewMode = "symbolic_kud" | "numeric_chant" | "dsl_editor";

interface Props {
  bundle: CompilationBundle;
  activeRow: number;
  dslError: string | null;
  compilingDsl: boolean;
  onSelectRow: (row: number) => void;
  onCompileDsl: (dsl: string) => void;
}

function downloadText(filename: string, content: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const TalimScrollPanel: React.FC<Props> = ({
  bundle,
  activeRow,
  dslError,
  compilingDsl,
  onSelectRow,
  onCompileDsl,
}) => {
  const [mode, setMode] = useState<TalimViewMode>("symbolic_kud");
  const [draftDsl, setDraftDsl] = useState(bundle.talim_dsl);
  const [pageIdx, setPageIdx] = useState(0);
  const activeElRef = useRef<HTMLButtonElement | null>(null);

  const PAGE_SIZE = 40;
  const totalPages = Math.max(1, Math.ceil(bundle.rows.length / PAGE_SIZE));

  useEffect(() => {
    setDraftDsl(bundle.talim_dsl);
    setPageIdx(0);
  }, [bundle.talim_dsl]);

  useEffect(() => {
    const targetPage = Math.floor(activeRow / PAGE_SIZE);
    setPageIdx(targetPage);
  }, [activeRow]);

  useEffect(() => {
    if (mode !== "dsl_editor" && activeElRef.current) {
      activeElRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [activeRow, mode, pageIdx]);

  const pageRows = bundle.rows.slice(pageIdx * PAGE_SIZE, (pageIdx + 1) * PAGE_SIZE);

  return (
    <div className="talim-panel-inner">
      <div className="talim-subbar">
        <div className="segmented">
          <button
            type="button"
            className={mode === "symbolic_kud" ? "seg active" : "seg"}
            onClick={() => setMode("symbolic_kud")}
          >
            <BookOpen size={13} /> Symbolic Kud
          </button>
          <button
            type="button"
            className={mode === "numeric_chant" ? "seg active" : "seg"}
            onClick={() => setMode("numeric_chant")}
          >
            <Volume2 size={13} /> Numeric & Vachun
          </button>
          <button
            type="button"
            className={mode === "dsl_editor" ? "seg active" : "seg"}
            onClick={() => setMode("dsl_editor")}
          >
            <Code2 size={13} /> Edit Talim DSL
          </button>
        </div>

        <div className="row-actions">
          <button
            type="button"
            className="btn-ghost"
            onClick={() => downloadText("design.talim", bundle.talim_dsl)}
            title="Download Talim DSL"
          >
            <Download size={13} /> .talim
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => downloadText("talim_kud.svg", bundle.talim_scroll_svg, "image/svg+xml")}
            title="Download Authentic Symbolic SVG"
          >
            <Download size={13} /> .svg
          </button>
        </div>
      </div>

      {mode === "symbolic_kud" && (
        <div className="kud-scroll-list">
          <div className="kud-legend">
            <span>Read top → bottom • Click any row to jump loom • Hover glyph for count & dye shade</span>
            {totalPages > 1 && (
              <div className="kud-pager">
                <button
                  type="button"
                  className="btn-ghost btn-sm"
                  disabled={pageIdx === 0}
                  onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                >
                  Prev
                </button>
                <span className="mono-small">
                  R{pageIdx * PAGE_SIZE + 1}–{Math.min(bundle.rows.length, (pageIdx + 1) * PAGE_SIZE)} / {bundle.rows.length}
                </span>
                <button
                  type="button"
                  className="btn-ghost btn-sm"
                  disabled={pageIdx >= totalPages - 1}
                  onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
                >
                  Next
                </button>
              </div>
            )}
          </div>
          {pageRows.map((r) => {
            const isActive = r.weave_row === activeRow;
            return (
              <button
                key={r.weave_row}
                ref={isActive ? activeElRef : undefined}
                type="button"
                className={isActive ? "kud-row active" : "kud-row"}
                onClick={() => onSelectRow(r.weave_row)}
              >
                <div
                  className="kud-svg-slot"
                  dangerouslySetInnerHTML={{ __html: r.row_svg }}
                />
              </button>
            );
          })}
        </div>
      )}

      {mode === "numeric_chant" && (
        <div className="chant-scroll-list">
          {totalPages > 1 && (
            <div className="kud-pager" style={{ marginBottom: 6 }}>
              <button
                type="button"
                className="btn-ghost btn-sm"
                disabled={pageIdx === 0}
                onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
              >
                Prev
              </button>
              <span className="mono-small">
                R{pageIdx * PAGE_SIZE + 1}–{Math.min(bundle.rows.length, (pageIdx + 1) * PAGE_SIZE)} / {bundle.rows.length}
              </span>
              <button
                type="button"
                className="btn-ghost btn-sm"
                disabled={pageIdx >= totalPages - 1}
                onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
              >
                Next
              </button>
            </div>
          )}
          {pageRows.map((r) => {
            const isActive = r.weave_row === activeRow;
            const textLine = r.repeat_of_prev
              ? "PORAS-PETTH (repeat previous row)"
              : r.blocks
                  .map((blk) =>
                    blk
                      .map((tok) =>
                        tok.kind === "run" ? `${tok.count}${tok.color_code}` : tok.op
                      )
                      .join(" ")
                  )
                  .join(" / ");
            return (
              <button
                key={r.weave_row}
                ref={isActive ? activeElRef : undefined}
                type="button"
                className={isActive ? "chant-row-item active" : "chant-row-item"}
                onClick={() => onSelectRow(r.weave_row)}
              >
                <div className="chant-row-top">
                  <span className="mono-badge">R{r.weave_row + 1}</span>
                  <code className="dsl-inline">{textLine}</code>
                </div>
                <div className="chant-row-sub">{r.full_chant}</div>
                {r.left_chant && r.right_chant && (
                  <div className="chant-split">
                    <span>{r.left_chant}</span>
                    <span>{r.right_chant}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {mode === "dsl_editor" && (
        <div className="dsl-editor-wrap">
          <p className="hint">
            Edit or paste any Talim script below (supports <code>@size</code>, <code>@color</code>,{" "}
            <code>/</code> Alch blocks, and <code>PORAS</code>), then load it directly onto the virtual loom.
          </p>
          <textarea
            className="dsl-textarea"
            value={draftDsl}
            onChange={(e) => setDraftDsl(e.target.value)}
            spellCheck={false}
          />
          {dslError && <div className="error-banner">{dslError}</div>}
          <button
            type="button"
            className="btn-primary"
            disabled={compilingDsl}
            onClick={() => onCompileDsl(draftDsl)}
          >
            <Play size={14} /> {compilingDsl ? "Parsing & Loading…" : "Compile Talim & Load onto Loom"}
          </button>
        </div>
      )}
    </div>
  );
};
