import React, { useEffect, useState } from "react";
import {
  Activity,
  Bot,
  BrainCircuit,
  CheckCircle2,
  Database,
  Dna,
  FileUp,
  GitCompare,
  Layers,
  Loader2,
  Play,
  Sparkles,
  Search,
} from "lucide-react";
import { analyzeSequence, fetchSamples } from "./api/client.js";
import CompositionCharts from "./components/CompositionCharts.jsx";
import DnaDigitalTwin3D from "./components/DnaDigitalTwin3D.jsx";
import EvidencePanel from "./components/EvidencePanel.jsx";
import ExplainableAiPanel from "./components/ExplainableAiPanel.jsx";
import MutationExplorer from "./components/MutationExplorer.jsx";
import ResearchAssistant from "./components/ResearchAssistant.jsx";
import SixFrameOrfViewer from "./components/SixFrameOrfViewer.jsx";
import SequenceToolkit from "./components/SequenceToolkit.jsx";

const PIPELINE_STAGES = [
  "FASTA Parsing & Validation",
  "Nucleotide Composition & GC Windowing",
  "Six-Frame Translation & ORF Detection",
  "Reference Alignment & Mutation Calling",
  "Explainable AI Attribution",
  "Biological Database Evidence Retrieval",
];

const TABS = [
  { id: "twin", label: "3D Twin & Composition", icon: Sparkles },
  { id: "orfs", label: "Six-Frame ORFs", icon: Layers },
  { id: "toolkit", label: "Sequence Toolkit", icon: Search },
  { id: "mutations", label: "Mutation Explorer", icon: GitCompare },
  { id: "xai", label: "Explainable AI", icon: BrainCircuit },
  { id: "evidence", label: "Database Evidence", icon: Database },
  { id: "assistant", label: "AI Assistant", icon: Bot },
];

export default function App() {
  const [samples, setSamples] = useState([]);
  const [activePresetId, setActivePresetId] = useState("");
  const [sampleFasta, setSampleFasta] = useState("");
  const [referenceFasta, setReferenceFasta] = useState("");
  const [geneHint, setGeneHint] = useState("");
  const [liveLookup, setLiveLookup] = useState(true);

  const [loading, setLoading] = useState(false);
  const [activeStageIdx, setActiveStageIdx] = useState(-1);
  const [error, setError] = useState("");
  const [analysis, setAnalysis] = useState(null);

  const [activeTab, setActiveTab] = useState("twin");
  const [selectedOrf, setSelectedOrf] = useState(null);
  const [focusBp, setFocusBp] = useState(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    fetchSamples()
      .then((list) => {
        setSamples(list);
        if (list.length > 0) {
          const first = list[0];
          setActivePresetId(first.id);
          setSampleFasta(first.sample_fasta);
          setReferenceFasta(first.reference_fasta);
          setGeneHint(first.gene);
          runPipeline(first.sample_fasta, first.reference_fasta, first.gene, true);
        }
      })
      .catch((err) => setError(err.message));
  }, []);

  const runPipeline = async (
    sFasta = sampleFasta,
    rFasta = referenceFasta,
    gHint = geneHint,
    live = liveLookup
  ) => {
    setError("");
    setLoading(true);
    setActiveStageIdx(0);

    // Animate pipeline stages visibly for hackathon presentation
    const stageTimer = setInterval(() => {
      setActiveStageIdx((prev) => (prev < PIPELINE_STAGES.length - 1 ? prev + 1 : prev));
    }, 170);

    try {
      const data = await analyzeSequence({
        sample_fasta: sFasta,
        reference_fasta: rFasta,
        gene_hint: gHint,
        min_orf_nt: 30,
        live_lookup: live,
      });
      clearInterval(stageTimer);
      setActiveStageIdx(PIPELINE_STAGES.length);
      setAnalysis(data);
      setSelectedOrf(data.orf_analysis?.top_orf || null);
      setFocusBp(null);
    } catch (err) {
      clearInterval(stageTimer);
      setActiveStageIdx(-1);
      setError(err.message || "Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPreset = (preset) => {
    setActivePresetId(preset.id);
    setSampleFasta(preset.sample_fasta);
    setReferenceFasta(preset.reference_fasta);
    setGeneHint(preset.gene);
    runPipeline(preset.sample_fasta, preset.reference_fasta, preset.gene, liveLookup);
  };

  const handleFileUpload = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = String(e.target?.result || "");
      setActivePresetId("");
      setSampleFasta(content);
      setGeneHint("");
      runPipeline(content, referenceFasta, "", liveLookup);
    };
    reader.readAsText(file);
  };

  const handleFocusFromMutation = (bp) => {
    setFocusBp(bp);
    setActiveTab("twin");
  };

  const handleSelectOrf = (orf) => {
    setSelectedOrf(orf);
    setFocusBp(Number(orf.start_bp));
  };

  const comp = analysis?.composition;
  const orfData = analysis?.orf_analysis;
  const cmpData = analysis?.comparison;
  const xai = analysis?.xai_report;

  return (
    <div className="app-shell">
      {/* Top Header */}
      <header className="header-bar">
        <div className="brand-group">
          <div className="brand-logo">
            <Dna size={23} />
          </div>
          <div>
            <h1 className="brand-title">GeneX AI</h1>
            <p className="brand-sub">
              Explainable DNA Digital Twin • Six-Frame ORF Engine • Evidence-Backed Mutation Explorer
            </p>
          </div>
        </div>

        <div className="status-pills">
          <span className="pill live">
            <Activity size={13} /> Bioinformatics Engine Ready
          </span>
          <span className="pill cyan">3D WebGL Digital Twin</span>
          <span className="pill">NCBI / Ensembl / UniProt / ClinVar</span>
        </div>
      </header>

      <div className="grid-main">
        {/* Left Control & Pipeline Sidebar */}
        <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="panel">
            <div className="panel-header">
              <h2 className="panel-title">
                <FileUp size={17} color="#06b6d4" />
                Sequence & FASTA Input
              </h2>
            </div>

            <div className="muted" style={{ marginBottom: 8 }}>
              Quick Demo Presets:
            </div>
            <div className="preset-grid">
              {samples.map((s) => (
                <button
                  key={s.id}
                  className={`preset-btn ${activePresetId === s.id ? "active" : ""}`}
                  onClick={() => handleSelectPreset(s)}
                >
                  <span className="gene-tag">{s.gene}</span>
                  <span className="preset-name">{s.name.split("(")[0].trim()}</span>
                </button>
              ))}
            </div>

            {/* Drag & Drop FASTA Upload */}
            <label
              className={`dropzone ${dragging ? "dragging" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                handleFileUpload(e.dataTransfer.files?.[0]);
              }}
            >
              <input
                type="file"
                accept=".fasta,.fa,.fna,.txt"
                style={{ display: "none" }}
                onChange={(e) => handleFileUpload(e.target.files?.[0])}
              />
              <div style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                Drop <code>.fasta</code> / <code>.fa</code> file or click to upload
              </div>
              <div className="muted" style={{ fontSize: "0.73rem", marginTop: 2 }}>
                Processes immediately through all 6 analysis stages
              </div>
            </label>

            <div style={{ marginBottom: 10 }}>
              <label className="field-label">
                <span>Sample FASTA Sequence</span>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: "2px 7px", fontSize: "0.7rem" }}
                  onClick={() => {
                    setActivePresetId("");
                    setSampleFasta("");
                  }}
                >
                  Clear
                </button>
              </label>
              <textarea
                rows={5}
                className="fasta-input"
                placeholder=">Sample_DNA&#10;ATGCGATCG..."
                value={sampleFasta}
                onChange={(e) => {
                  setActivePresetId("");
                  setSampleFasta(e.target.value);
                }}
              />
            </div>

            <div style={{ marginBottom: 10 }}>
              <label className="field-label">
                <span>Reference FASTA (Optional — for Mutation Explorer)</span>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: "2px 7px", fontSize: "0.7rem" }}
                  onClick={() => setReferenceFasta("")}
                >
                  Clear
                </button>
              </label>
              <textarea
                rows={4}
                className="fasta-input"
                placeholder=">Reference_Seq&#10;ATGCGATCG..."
                value={referenceFasta}
                onChange={(e) => setReferenceFasta(e.target.value)}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, marginBottom: 12, alignItems: "end" }}>
              <div>
                <label className="field-label">Gene Hint (Optional)</label>
                <input
                  className="text-input"
                  placeholder="e.g. TP53, HBB, BRCA1"
                  value={geneHint}
                  onChange={(e) => setGeneHint(e.target.value)}
                />
              </div>
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: "0.76rem",
                  color: "#94a3b8",
                  paddingBottom: 9,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={liveLookup}
                  onChange={(e) => setLiveLookup(e.target.checked)}
                />
                Live DB APIs
              </label>
            </div>

            <button
              className="btn-primary"
              onClick={() => runPipeline()}
              disabled={loading || !sampleFasta.trim()}
            >
              {loading ? <Loader2 size={17} /> : <Play size={16} />}
              {loading ? "Processing DNA Sequence..." : "Analyze DNA Sequence"}
            </button>

            {error && (
              <div
                style={{
                  marginTop: 10,
                  padding: "9px 11px",
                  borderRadius: 9,
                  background: "rgba(244,63,94,0.14)",
                  border: "1px solid rgba(244,63,94,0.4)",
                  color: "#fda4af",
                  fontSize: "0.78rem",
                }}
              >
                {error}
              </div>
            )}
          </div>

          {/* Live Processing Pipeline Telemetry */}
          <div className="panel">
            <div className="panel-header" style={{ marginBottom: 6 }}>
              <h3 className="panel-title">Pipeline Telemetry</h3>
              {analysis && (
                <span className="pill live">{analysis.total_duration_ms} ms</span>
              )}
            </div>
            <div className="pipeline-list">
              {PIPELINE_STAGES.map((stageName, idx) => {
                const backendStep = analysis?.pipeline_steps?.[idx];
                const isDone = !loading && backendStep?.status === "completed";
                const isSkipped = !loading && backendStep?.status === "skipped";
                const isRunning = loading && idx === activeStageIdx;
                const isPassed = loading && idx < activeStageIdx;

                return (
                  <div key={stageName} className={`pipeline-step ${isRunning ? "running" : ""}`}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {isRunning ? (
                        <Loader2 size={14} color="#22d3ee" />
                      ) : isDone || isPassed ? (
                        <CheckCircle2 size={14} color="#10b981" />
                      ) : (
                        <span
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: "50%",
                            border: "1px solid #475569",
                            display: "inline-block",
                          }}
                        />
                      )}
                      <div>
                        <div style={{ fontWeight: 500 }}>{stageName}</div>
                        {backendStep && !loading && (
                          <div className="muted" style={{ fontSize: "0.71rem" }}>
                            {backendStep.detail}
                          </div>
                        )}
                      </div>
                    </div>
                    {backendStep && !loading && (
                      <span className="mono muted" style={{ fontSize: "0.71rem" }}>
                        {isSkipped ? "skip" : `${backendStep.duration_ms}ms`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Analysis Workspace */}
        <main>
          {analysis ? (
            <>
              {/* Top KPI Summary Strip */}
              <div className="kpi-strip">
                <div className="kpi-card">
                  <div className="kpi-label">Sequence Length</div>
                  <div className="kpi-value">{comp.length_bp} bp</div>
                  <div className="kpi-sub">{analysis.header.slice(0, 34)}</div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">GC Content & Tm</div>
                  <div className="kpi-value" style={{ color: "#22d3ee" }}>
                    {comp.gc_content_pct}%
                  </div>
                  <div className="kpi-sub">
                    AT: {comp.at_content_pct}% • Tm ≈ {comp.estimated_tm_c} °C
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Six-Frame ORFs</div>
                  <div className="kpi-value" style={{ color: "#a78bfa" }}>
                    {orfData.total_orfs_detected}
                  </div>
                  <div className="kpi-sub">
                    {orfData.top_orf
                      ? `Top: ${orfData.top_orf.frame} (${orfData.top_orf.length_aa} aa)`
                      : "No ORF above threshold"}
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">Variants Called</div>
                  <div
                    className="kpi-value"
                    style={{ color: cmpData?.total_mutations > 0 ? "#fb7185" : "#34d399" }}
                  >
                    {cmpData ? cmpData.total_mutations : "—"}
                  </div>
                  <div className="kpi-sub">
                    {cmpData ? `${cmpData.identity_pct}% ref identity` : "Single-seq mode"}
                  </div>
                </div>
                <div className="kpi-card">
                  <div className="kpi-label">XAI Risk / Coding</div>
                  <div className="kpi-value" style={{ color: "#fbbf24" }}>
                    {xai.variant_impact
                      ? xai.variant_impact.overall_risk_score
                      : xai.coding_potential.score}
                  </div>
                  <div className="kpi-sub">
                    {xai.variant_impact
                      ? "Variant impact score"
                      : xai.coding_potential.label}
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div className="tabs-bar">
                {TABS.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <Icon size={15} />
                      {tab.label}
                      {tab.id === "mutations" && cmpData?.total_mutations > 0 && (
                        <span className="pill danger" style={{ padding: "1px 7px", fontSize: "0.7rem" }}>
                          {cmpData.total_mutations}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Content */}
              {activeTab === "twin" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <DnaDigitalTwin3D
                    sequence={analysis.sequence}
                    orfs={orfData.orfs}
                    mutations={cmpData?.mutations || []}
                    selectedOrf={selectedOrf}
                    focusPositionBp={focusBp}
                  />
                  <CompositionCharts composition={comp} />
                </div>
              )}

              {activeTab === "toolkit" && <SequenceToolkit fasta={sampleFasta} />}

              {activeTab === "orfs" && (
                <SixFrameOrfViewer
                  orfAnalysis={orfData}
                  seqLength={comp.length_bp}
                  selectedOrf={selectedOrf}
                  onSelectOrf={handleSelectOrf}
                />
              )}

              {activeTab === "mutations" && (
                <MutationExplorer
                  comparison={cmpData}
                  onFocusPosition={handleFocusFromMutation}
                />
              )}

              {activeTab === "xai" && <ExplainableAiPanel xaiReport={xai} />}

              {activeTab === "evidence" && <EvidencePanel evidence={analysis.evidence} />}

              {activeTab === "assistant" && <ResearchAssistant analysis={analysis} />}
            </>
          ) : (
            <div className="panel" style={{ textAlign: "center", padding: 60 }}>
              <Dna size={40} color="#06b6d4" />
              <h2 style={{ marginTop: 12 }}>Loading GeneX AI Sequence Engine...</h2>
              <p className="muted">Upload a FASTA sequence or pick a preset on the left to begin.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
