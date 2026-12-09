import React from "react";
import { Database, ExternalLink, ShieldCheck } from "lucide-react";

export default function EvidencePanel({ evidence }) {
  if (!evidence) return null;

  const { detected_gene, live_api_connected, evidence_count, records = [] } = evidence;

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">
            <Database size={17} color="#10b981" />
            Evidence-Backed Biological Database Integration
          </h3>
          <div className="muted">
            Detected Locus / Gene: <strong style={{ color: "#f1f5f9" }}>{detected_gene}</strong> • {evidence_count} evidence record(s)
          </div>
        </div>
        <span className={`pill ${live_api_connected ? "live" : "cyan"}`}>
          <ShieldCheck size={13} />
          {live_api_connected ? "Live NCBI / Ensembl / UniProt Connected" : "Verified Biological Snapshots + Local Proof"}
        </span>
      </div>

      <div className="evidence-grid">
        {records.map((rec, idx) => (
          <div key={idx} className="evidence-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <span className="pill cyan" style={{ padding: "3px 9px" }}>
                {rec.database}
              </span>
              <span className="pill live" style={{ padding: "3px 9px" }}>
                Conf: {Math.round(Number(rec.confidence || 0.9) * 100)}%
              </span>
            </div>

            <div className="mono" style={{ fontSize: "0.84rem", fontWeight: 600, color: "#38bdf8" }}>
              {rec.reference_id}
            </div>

            <div style={{ fontWeight: 600, fontSize: "0.86rem" }}>{rec.title}</div>

            <div className="muted" style={{ fontSize: "0.78rem", lineHeight: 1.5, flex: 1 }}>
              {rec.summary}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: 8,
                borderTop: "1px solid rgba(148,163,184,0.1)",
                fontSize: "0.73rem",
              }}
            >
              <span className="muted">{rec.retrieval_mode || rec.evidence_type}</span>
              {rec.url && (
                <a
                  href={rec.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "#22d3ee",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontWeight: 500,
                  }}
                >
                  Open Record <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
