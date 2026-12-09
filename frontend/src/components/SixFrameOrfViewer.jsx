import React from "react";
import { Dna, Layers } from "lucide-react";

export default function SixFrameOrfViewer({
  orfAnalysis,
  seqLength,
  selectedOrf,
  onSelectOrf,
}) {
  if (!orfAnalysis) return null;

  const { frames = [], orfs = [], total_orfs_detected } = orfAnalysis;

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">
            <Layers size={17} color="#8b5cf6" />
            Six-Frame ORF Detection (+1, +2, +3, -1, -2, -3)
          </h3>
          <div className="muted">
            Standard Genetic Code (NCBI Table 1) • Click an ORF to highlight its region on the 3D DNA Digital Twin
          </div>
        </div>
        <span className="pill cyan">{total_orfs_detected} ORF(s) detected</span>
      </div>

      {/* Six-Frame Visual Track Map */}
      <div
        style={{
          background: "#070b16",
          border: "1px solid rgba(148,163,184,0.14)",
          borderRadius: 12,
          padding: 12,
          marginBottom: 16,
        }}
      >
        {frames.map((frame) => {
          const frameOrfs = orfs.filter((o) => o.frame === frame.frame);
          return (
            <div
              key={frame.frame}
              style={{
                display: "grid",
                gridTemplateColumns: "56px 1fr 110px",
                alignItems: "center",
                gap: 10,
                marginBottom: 8,
              }}
            >
              <span
                className="mono"
                style={{
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  color: frame.strand === "+" ? "#22d3ee" : "#a78bfa",
                }}
              >
                {frame.frame}
              </span>
              <div
                style={{
                  position: "relative",
                  height: 18,
                  background: "rgba(30,41,59,0.5)",
                  borderRadius: 6,
                  overflow: "hidden",
                }}
              >
                {frameOrfs.map((orf) => {
                  const leftPct = ((orf.start_bp - 1) / Math.max(1, seqLength)) * 100;
                  const widthPct = Math.max(2, ((orf.end_bp - orf.start_bp + 1) / Math.max(1, seqLength)) * 100);
                  const isSel = selectedOrf?.orf_id === orf.orf_id;
                  return (
                    <button
                      key={orf.orf_id}
                      onClick={() => onSelectOrf(orf)}
                      title={`${orf.orf_id} (${orf.start_bp}-${orf.end_bp} bp, ${orf.length_aa} aa)`}
                      style={{
                        position: "absolute",
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        top: 2,
                        bottom: 2,
                        borderRadius: 4,
                        border: isSel ? "1.5px solid #fff" : "none",
                        cursor: "pointer",
                        background:
                          frame.strand === "+"
                            ? "linear-gradient(90deg, #06b6d4, #3b82f6)"
                            : "linear-gradient(90deg, #8b5cf6, #ec4899)",
                      }}
                    />
                  );
                })}
              </div>
              <span className="muted mono" style={{ fontSize: "0.72rem", textAlign: "right" }}>
                {frame.orf_count} ORF • {frame.stop_codons_count} stop
              </span>
            </div>
          );
        })}
      </div>

      {/* Detected ORFs Table */}
      {orfs.length > 0 ? (
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>ORF</th>
                <th>Frame</th>
                <th>Coordinates</th>
                <th>Length</th>
                <th>Coding Score</th>
                <th>Kozak / GC3</th>
                <th>Protein Preview</th>
              </tr>
            </thead>
            <tbody>
              {orfs.map((orf) => {
                const isSel = selectedOrf?.orf_id === orf.orf_id;
                return (
                  <tr
                    key={orf.orf_id}
                    onClick={() => onSelectOrf(orf)}
                    style={{
                      cursor: "pointer",
                      background: isSel ? "rgba(6,182,212,0.12)" : undefined,
                    }}
                  >
                    <td className="mono" style={{ fontWeight: 600, color: "#22d3ee" }}>
                      {orf.orf_id}
                      {orf.rank === 1 && (
                        <span className="pill live" style={{ marginLeft: 6, padding: "2px 6px", fontSize: "0.66rem" }}>
                          Top
                        </span>
                      )}
                    </td>
                    <td className="mono">{orf.frame}</td>
                    <td className="mono">
                      {orf.start_bp}..{orf.end_bp} bp
                    </td>
                    <td className="mono">
                      {orf.length_nt} nt / <strong>{orf.length_aa} aa</strong>
                    </td>
                    <td>
                      <span className="pill cyan" style={{ padding: "2px 8px" }}>
                        {orf.coding_score}
                      </span>
                    </td>
                    <td className="mono" style={{ fontSize: "0.75rem" }}>
                      Kozak {orf.kozak_score} • GC3 {orf.gc3_pct}%
                    </td>
                    <td className="mono" style={{ fontSize: "0.72rem", color: "#cbd5e1", maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      <Dna size={12} style={{ marginRight: 4, verticalAlign: "-2px" }} />
                      {orf.protein_sequence}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="muted">No ORFs met the minimum length threshold. Try lowering the minimum ORF length.</div>
      )}
    </div>
  );
}
