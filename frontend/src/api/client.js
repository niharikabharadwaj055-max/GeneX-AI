const API_BASE = import.meta.env.VITE_API_BASE || "";

export async function fetchSamples() {
  const res = await fetch(`${API_BASE}/api/samples`);
  if (!res.ok) throw new Error("Failed to load sample FASTA presets.");
  const data = await res.json();
  return data.samples || [];
}

export async function analyzeSequence({
  sample_fasta,
  reference_fasta,
  gene_hint,
  min_orf_nt = 30,
  live_lookup = true,
}) {
  const res = await fetch(`${API_BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      sample_fasta,
      reference_fasta: reference_fasta?.trim() ? reference_fasta : null,
      gene_hint: gene_hint?.trim() ? gene_hint : null,
      min_orf_nt,
      live_lookup,
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Sequence analysis failed.");
  }
  return data;
}

export async function askAssistant(question, analysis) {
  const res = await fetch(`${API_BASE}/api/assistant`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question, analysis }),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Assistant request failed.");
  }
  return data;
}

export async function runSequenceToolkit(sequence_fasta, custom_motif = "") {
  const res = await fetch(`${API_BASE}/api/toolkit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sequence_fasta, custom_motif }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Sequence toolkit failed.");
  return data;
}
