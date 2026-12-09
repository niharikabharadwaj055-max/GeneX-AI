import React from "react";
import { BrainCircuit, CheckCircle2, ShieldAlert } from "lucide-react";

function AttributionList({ items }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {items.map((item, idx) => {
        const val = Number(item.contribution || 0);
        const pct = Math.min(100, Math.abs(val) * 220);
        const isPos = val > 0;
        const barColor = val === 0 ? "#64748b" : isPos ? "#06b6d4" : "#f43f5e";

        return (
          <div
            key={idx}
            style={{
              background: "#0b1120",
              border: "1px solid rgba(148,163,184,0.12)",
              borderRadius: 10,
              padding: 11,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginBottom: 4 }}>
              <strong style={{ fontSize: "0.84rem" }}>{item.feature}</strong>
              <span
                className="mono"
                style={{
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: isPos ? "#22d3ee" : val < 0 ? "#fb7185" : "#94a3b8",
                }}
              >
                {val >= 0 ? `+${val.toFixed(3)}` : val.toFixed(3)}
              </span>
            </div>
            <div className="mono muted" style={{ fontSize: "0.74rem", marginBottom: 6 }}>
              Observed: {item.observed_value}
            </div>
            <div className="xai-bar-track" style={{ marginBottom: 6 }}>
              <div className="xai-bar-fill" style={{ width: `${pct}%`, background: barColor }} />
            </div>
            <div className="muted" style={{ fontSize: "0.77rem", lineHeight: 1.45 }}>
              {item.explanation}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ExplainableAiPanel({ xaiReport }) {
  if (!xaiReport) return null;

  const { model_architecture, coding_potential, variant_impact, confidence_calibration } = xaiReport;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">
              <BrainCircuit size={17} color="#22d3ee" />
              Explainable AI (XAI) Attribution & Reasoning Audit
            </h3>
            <div className="muted">{model_architecture}</div>
          </div>
          <span className="pill live">
            Model Confidence: {Math.round((confidence_calibration?.overall_confidence || 0.8) * 100)}%
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: variant_impact ? "1fr 1fr" : "1fr", gap: 16 }}>
          {/* Coding Potential Breakdown */}
          <div style={{ background: "#10182b", borderRadius: 12, padding: 14, border: "1px solid rgba(148,163,184,0.14)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div>
                <div className="kpi-label">Coding Potential Score</div>
                <div className="kpi-value" style={{ color: "#22d3ee" }}>
                  {coding_potential.score}
                </div>
                <div className="muted">{coding_potential.label}</div>
              </div>
              <span className="pill cyan">Base prior: {coding_potential.base_prior}</span>
            </div>
            <AttributionList items={coding_potential.attributions || []} />
          </div>

          {/* Variant Impact Breakdown */}
          {variant_impact && (
            <div style={{ background: "#10182b", borderRadius: 12, padding: 14, border: "1px solid rgba(244,63,94,0.25)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <div>
                  <div className="kpi-label">Variant Pathogenicity / Impact Score</div>
                  <div
                    className="kpi-value"
                    style={{
                      color:
                        variant_impact.overall_risk_score >= 0.7
                          ? "#fb7185"
                          : variant_impact.overall_risk_score >= 0.4
                          ? "#fbbf24"
                          : "#34d399",
                    }}
                  >
                    {variant_impact.overall_risk_score}
                  </div>
                  <div className="muted">{variant_impact.classification}</div>
                </div>
                <span className="pill warn">Prior: {variant_impact.base_prior}</span>
              </div>

              <AttributionList items={variant_impact.attributions || []} />

              {variant_impact.reasoning_steps?.length > 0 && (
                <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid rgba(148,163,184,0.14)" }}>
                  <div className="kpi-label" style={{ marginBottom: 8 }}>
                    Step-by-Step Decision Trace
                  </div>
                  {variant_impact.reasoning_steps.map((step, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, fontSize: "0.78rem", marginBottom: 6 }}>
                      <ShieldAlert size={14} color="#fb7185" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Confidence Calibration Notes */}
        <div
          style={{
            marginTop: 14,
            padding: 12,
            borderRadius: 10,
            background: "rgba(16,185,129,0.07)",
            border: "1px solid rgba(16,185,129,0.22)",
          }}
        >
          <div className="kpi-label" style={{ color: "#34d399", marginBottom: 6 }}>
            Confidence Calibration Factors
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {(confidence_calibration?.factors || []).map((f, i) => (
              <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: "0.79rem" }}>
                <CheckCircle2 size={14} color="#34d399" /> {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
