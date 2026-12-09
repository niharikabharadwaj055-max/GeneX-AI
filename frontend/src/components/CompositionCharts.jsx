import React from "react";
import { Activity, BarChart3 } from "lucide-react";

const BASE_META = [
  { key: "A", name: "Adenine (A)", color: "#10b981" },
  { key: "T", name: "Thymine (T)", color: "#f43f5e" },
  { key: "G", name: "Guanine (G)", color: "#f59e0b" },
  { key: "C", name: "Cytosine (C)", color: "#06b6d4" },
];

export default function CompositionCharts({ composition }) {
  if (!composition) return null;

  const { counts, percentages, gc_content_pct, at_content_pct, gc_profile, sliding_window_bp } =
    composition;

  // Build SVG path for sliding-window GC profile
  const svgW = 640;
  const svgH = 170;
  const padL = 36;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const pts = (gc_profile || []).map((pt, idx) => {
    const x =
      gc_profile.length > 1 ? padL + (idx / (gc_profile.length - 1)) * plotW : padL + plotW / 2;
    const y = padT + plotH - (Math.min(100, Math.max(0, pt.gc_pct)) / 100) * plotH;
    return { x, y, ...pt };
  });

  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath =
    pts.length > 1
      ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${padT + plotH} L${pts[0].x.toFixed(1)},${padT + plotH} Z`
      : "";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1.35fr", gap: 16 }}>
      {/* Nucleotide Composition Card */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">
            <BarChart3 size={17} color="#10b981" />
            Nucleotide Composition
          </h3>
          <span className="pill cyan">
            GC {gc_content_pct}% / AT {at_content_pct}%
          </span>
        </div>

        {/* Stacked GC/AT bar */}
        <div
          style={{
            display: "flex",
            height: 12,
            borderRadius: 99,
            overflow: "hidden",
            marginBottom: 16,
            border: "1px solid rgba(148,163,184,0.2)",
          }}
        >
          {BASE_META.map((b) => (
            <div
              key={b.key}
              title={`${b.name}: ${percentages[b.key]}%`}
              style={{
                width: `${percentages[b.key]}%`,
                background: b.color,
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          {BASE_META.map((b) => (
            <div key={b.key}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.8rem",
                  marginBottom: 4,
                }}
              >
                <span>
                  <span className="legend-dot" style={{ background: b.color }} />
                  {b.name}
                </span>
                <span className="mono">
                  {counts[b.key]} bp ({percentages[b.key]}%)
                </span>
              </div>
              <div className="xai-bar-track">
                <div
                  className="xai-bar-fill"
                  style={{ width: `${percentages[b.key]}%`, background: b.color }}
                />
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            marginTop: 16,
            paddingTop: 12,
            borderTop: "1px solid rgba(148,163,184,0.12)",
            fontSize: "0.78rem",
          }}
        >
          <div>
            <div className="muted">GC Skew (G-C)/(G+C)</div>
            <div className="mono" style={{ fontWeight: 600, marginTop: 2 }}>
              {composition.gc_skew}
            </div>
          </div>
          <div>
            <div className="muted">CpG O/E Ratio</div>
            <div className="mono" style={{ fontWeight: 600, marginTop: 2 }}>
              {composition.cpg_oe_ratio} ({composition.cpg_dinucleotides} sites)
            </div>
          </div>
        </div>
      </div>

      {/* Sliding-Window GC Content Profile */}
      <div className="panel">
        <div className="panel-header">
          <div>
            <h3 className="panel-title">
              <Activity size={17} color="#06b6d4" />
              Sliding-Window GC% Profile
            </h3>
            <div className="muted">Window size: {sliding_window_bp} bp across {composition.length_bp} bp</div>
          </div>
          <span className="pill live">Tm ≈ {composition.estimated_tm_c} °C</span>
        </div>

        <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: "100%", height: "auto", display: "block" }}>
          <defs>
            <linearGradient id="gcArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {[25, 50, 75].map((pct) => {
            const y = padT + plotH - (pct / 100) * plotH;
            return (
              <g key={pct}>
                <line
                  x1={padL}
                  y1={y}
                  x2={svgW - padR}
                  y2={y}
                  stroke={pct === 50 ? "rgba(245,158,11,0.35)" : "rgba(148,163,184,0.12)"}
                  strokeDasharray={pct === 50 ? "4 4" : "2 3"}
                />
                <text x={4} y={y + 4} fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">
                  {pct}%
                </text>
              </g>
            );
          })}

          {areaPath && <path d={areaPath} fill="url(#gcArea)" />}
          {linePath && <path d={linePath} fill="none" stroke="#22d3ee" strokeWidth="2.4" />}

          {pts.map((p, idx) => (
            <circle key={idx} cx={p.x} cy={p.y} r="3" fill="#22d3ee">
              <title>{`bp ${p.start}-${p.end}: ${p.gc_pct}% GC`}</title>
            </circle>
          ))}

          <text x={padL} y={svgH - 6} fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">
            1 bp
          </text>
          <text
            x={svgW - padR}
            y={svgH - 6}
            textAnchor="end"
            fill="#64748b"
            fontSize="10"
            fontFamily="JetBrains Mono"
          >
            {composition.length_bp} bp
          </text>
        </svg>
      </div>
    </div>
  );
}
