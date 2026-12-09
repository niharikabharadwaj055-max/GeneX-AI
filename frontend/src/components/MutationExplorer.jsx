import React from "react";
import { AlertTriangle, GitCompare, Target } from "lucide-react";

const SEVERITY_CLASS = {
  Critical: "danger",
  High: "danger",
  Moderate: "warn",
  Low: "live",
};

export default function MutationExplorer({ comparison, onFocusPosition }) {
  if (!comparison) {
    return (
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <GitCompare size={17} color="#f43f5e" />
            Visual Mutation Explorer
          </h3>
        </div>
        <div className="muted">
          No reference FASTA sequence was provided. Paste or upload a reference FASTA (or select a curated preset) to align sequences and explore SNPs, insertions, deletions, and protein consequences.
        </div>
      </div>
    );
  }

  const {
    reference_header,
    alignment_length,
    matches,
    mismatches,
    gaps,
    identity_pct,
    total_mutations,
    mutations = [],
    alignment_blocks = [],
  } = comparison;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Summary & Variant Table */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">
              <GitCompare size={17} color="#f43f5e" />
              Visual Mutation Explorer
            </h3>
            <div className="muted">
              Reference: <span className="mono">{reference_header}</span> • {alignment_length} aligned positions ({matches} matches, {mismatches} SNPs, {gaps} gap bases)
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="pill cyan">{identity_pct}% Identity</span>
            <span className={`pill ${total_mutations > 0 ? "danger" : "live"}`}>
              {total_mutations} Variant(s)
            </span>
          </div>
        </div>

        {mutations.length > 0 ? (
          <div style={{ overflowX: "auto" }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Type</th>
                  <th>HGVS / Pos</th>
                  <th>Codon Change</th>
                  <th>Protein Effect</th>
                  <th>Consequence</th>
                  <th>Severity</th>
                  <th>3D</th>
                </tr>
              </thead>
              <tbody>
                {mutations.map((m) => (
                  <tr key={m.id}>
                    <td className="mono" style={{ fontWeight: 600 }}>{m.id}</td>
                    <td>{m.type}</td>
                    <td className="mono" style={{ color: "#fda4af" }}>{m.hgvs_dna}</td>
                    <td className="mono" style={{ fontSize: "0.75rem" }}>{m.codon_change}</td>
                    <td className="mono" style={{ fontWeight: 600 }}>{m.aa_change}</td>
                    <td>
                      <div>{m.consequence}</div>
                      <div className="muted" style={{ fontSize: "0.73rem", marginTop: 2 }}>
                        {m.rationale}
                      </div>
                    </td>
                    <td>
                      <span className={`pill ${SEVERITY_CLASS[m.severity] || "warn"}`}>
                        <AlertTriangle size={12} /> {m.severity}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-ghost"
                        onClick={() => onFocusPosition?.(Number(m.qry_pos || m.ref_pos))}
                        title="Focus this mutation on the 3D DNA Digital Twin"
                      >
                        <Target size={13} /> 3D
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="pill live">100% Sequence Concordance — Zero mutations detected.</div>
        )}
      </div>

      {/* Base-by-Base Visual Alignment Diff */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">Pairwise Alignment Diff Track</h3>
          <span className="muted">| match • * SNP mismatch • - indel gap</span>
        </div>

        {alignment_blocks.map((blk) => (
          <div key={blk.aln_start} className="alignment-block">
            <div style={{ display: "flex", gap: 12 }}>
              <span className="muted" style={{ minWidth: 85 }}>
                REF {String(blk.ref_start).padStart(4, " ")}:
              </span>
              <span>
                {blk.ref_seq.split("").map((ch, idx) => {
                  const qCh = blk.qry_seq[idx];
                  const cls = ch === "-" || qCh === "-" ? "base-gap" : ch !== qCh ? "base-mut" : "";
                  return (
                    <span key={idx} className={cls}>
                      {ch}
                    </span>
                  );
                })}
              </span>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <span className="muted" style={{ minWidth: 85 }}>
                MATCH    :
              </span>
              <span className="base-match">
                {blk.match_line.split("").map((ch, idx) => (
                  <span key={idx} className={ch === "*" ? "base-mut" : ch === " " ? "base-gap" : ""}>
                    {ch}
                  </span>
                ))}
              </span>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <span className="muted" style={{ minWidth: 85 }}>
                QRY {String(blk.qry_start).padStart(4, " ")}:
              </span>
              <span>
                {blk.qry_seq.split("").map((ch, idx) => {
                  const rCh = blk.ref_seq[idx];
                  const cls = ch === "-" || rCh === "-" ? "base-gap" : ch !== rCh ? "base-mut" : "";
                  return (
                    <span key={idx} className={cls}>
                      {ch}
                    </span>
                  );
                })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
