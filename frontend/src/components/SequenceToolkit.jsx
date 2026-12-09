import React, { useEffect, useState } from "react";
import { Dna, Search, RefreshCw, Copy, CheckCircle2 } from "lucide-react";
import { runSequenceToolkit } from "../api/client.js";

export default function SequenceToolkit({ fasta = "" }) {
  const [motif, setMotif] = useState("GAATTC");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const analyze = async () => {
    if (!fasta.trim()) return;
    setLoading(true);
    setError("");
    try {
      const data = await runSequenceToolkit(fasta, motif);
      setResult(data);
    } catch (err) {
      setError(err.message || "Could not run sequence tools.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { analyze(); }, [fasta]);

  const copyReverseComplement = async () => {
    if (!result?.reverse_complement) return;
    try {
      await navigator.clipboard.writeText(result.reverse_complement);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setError("Clipboard access was blocked by the browser.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <section className="panel">
        <div className="panel-header">
          <h2 className="panel-title"><Dna size={18} color="#22d3ee" /> Sequence Toolkit</h2>
          <span className="pill live">{result?.length_bp || 0} bp loaded</span>
        </div>
        <p className="muted" style={{ marginTop: 0 }}>Explore reverse complement, six-frame protein translations, restriction enzyme sites and custom IUPAC motif matches.</p>
        <div style={{ display: "flex", gap: 9, flexWrap: "wrap", alignItems: "end" }}>
          <div style={{ flex: "1 1 220px" }}>
            <label className="field-label">Custom DNA motif (IUPAC symbols supported)</label>
            <input className="text-input" value={motif} onChange={(e) => setMotif(e.target.value)} placeholder="e.g. GAATTC or GGNCC" />
          </div>
          <button className="btn-primary" onClick={analyze} disabled={loading || !fasta.trim()}>
            {loading ? <RefreshCw size={15} className="spin" /> : <Search size={15} />} {loading ? "Scanning..." : "Run toolkit"}
          </button>
        </div>
        {error && <p style={{ color: "#fda4af", fontSize: "0.82rem" }}>{error}</p>}
      </section>

      {result && <>
        <section className="panel">
          <div className="panel-header"><h3 className="panel-title">Reverse Complement</h3><button className="btn-ghost" onClick={copyReverseComplement}>{copied ? <CheckCircle2 size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy sequence"}</button></div>
          <div className="mono" style={{ lineHeight: 1.8, overflowWrap: "anywhere", color: "#67e8f9", fontSize: "0.82rem" }}>{result.reverse_complement}</div>
        </section>

        <section className="panel">
          <div className="panel-header"><h3 className="panel-title">Restriction Enzyme Map</h3><span className="pill">{result.restriction_sites.length} enzyme types found</span></div>
          {result.restriction_sites.length ? <div style={{ overflowX: "auto" }}><table className="data-table"><thead><tr><th>Enzyme</th><th>Recognition site</th><th>Hits</th><th>Positions (1-based)</th></tr></thead><tbody>{result.restriction_sites.map((site) => <tr key={site.enzyme}><td>{site.enzyme}</td><td className="mono">{site.recognition_site}</td><td>{site.count}</td><td className="mono">{site.positions_1based.join(", ")}</td></tr>)}</tbody></table></div> : <p className="muted">No listed restriction sites were found in this sequence.</p>}
          {result.custom_motif && <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: "rgba(34,211,238,0.07)", border: "1px solid rgba(34,211,238,0.18)" }}><strong>Custom motif {result.custom_motif.motif}</strong><div className="muted" style={{ marginTop: 5 }}>{result.custom_motif.count} match(es) at: {result.custom_motif.positions_1based.length ? result.custom_motif.positions_1based.join(", ") : "none"}</div></div>}
        </section>

        <section className="panel">
          <div className="panel-header"><h3 className="panel-title">Six-Frame Translation Preview</h3><span className="pill">Standard genetic code</span></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>{result.translations.map((frame) => <div key={frame.frame} style={{ padding: 12, borderRadius: 10, background: "rgba(15,23,42,0.7)", border: "1px solid rgba(148,163,184,0.15)" }}><div style={{ color: "#a78bfa", fontWeight: 700, marginBottom: 7 }}>{frame.frame} frame</div><div className="mono" style={{ overflowWrap: "anywhere", lineHeight: 1.7, fontSize: "0.78rem" }}>{frame.protein || "—"}</div></div>)}</div>
        </section>
        <p className="muted" style={{ fontSize: "0.72rem" }}>{result.disclaimer}</p>
      </>}
    </div>
  );
}
