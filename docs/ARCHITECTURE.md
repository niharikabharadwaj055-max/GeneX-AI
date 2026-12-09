# GeneX AI — System Architecture

## 1. High-Level Architecture

```
+-------------------------------------------------------------------+
|                     Frontend (React 18 + Vite)                    |
|  - FastaUploader & Animated 6-Stage Pipeline Telemetry            |
|  - DnaDigitalTwin3D (Three.js + OrbitControls + Raycaster)        |
|  - CompositionCharts (SVG Sliding-Window GC% & Base Composition)  |
|  - SixFrameOrfViewer (+1/+2/+3/-1/-2/-3 Track & Ranked Table)     |
|  - MutationExplorer (Pairwise Diff + HGVS Variant Consequence)    |
|  - ExplainableAiPanel (Additive Attribution + Reasoning Trace)    |
|  - EvidencePanel (NCBI / Ensembl / UniProt / ClinVar Cards)       |
|  - ResearchAssistant (Grounded Q&A with Citations)                |
+---------------------------------+---------------------------------+
                                  | REST / JSON (/api/*)
+---------------------------------v---------------------------------+
|                Backend API Server (Python ThreadingHTTPServer)    |
|  - GET  /api/health      - GET  /api/samples                      |
|  - POST /api/analyze     - POST /api/assistant                    |
+--+-------------+-------------+--------------+-------------+-------+
   |             |             |              |             |
   v             v             v              v             v
[bioinformatics] [alignment] [xai_engine] [evidence_client] [assistant]
 - FASTA parser   - Needleman- - Coding    - NCBI E-utils   - Gemini REST
 - GC/Tm/CpG        Wunsch DP    potential - Ensembl REST     (optional)
 - 6-Frame ORFs   - HGVS/AA    - Variant   - UniProt REST   - Grounded
 - Kozak & GC3      impact       risk      - Curated ClinVar  reasoner
```

## 2. Module Responsibilities

| Layer | File | Responsibility |
|---|---|---|
| Bioinformatics Core | `backend/app/bioinformatics.py` | IUPAC FASTA parsing, reverse complement, composition, sliding-window GC, $T_m$, CpG O/E, 6-frame ORF scanning, Kozak & GC3 scoring |
| Alignment & Variants | `backend/app/alignment.py` | Needleman-Wunsch global alignment (with `SequenceMatcher` fallback >1.8kb), SNP/indel calling, codon & amino-acid shift classification |
| Explainable AI | `backend/app/xai_engine.py` | Additive SHAP-style feature attributions, decision reasoning trace, confidence calibration |
| Biological Evidence | `backend/app/evidence_client.py` | Live NCBI / Ensembl / UniProt queries with 3.5s timeout + curated offline RefSeq/ClinVar snapshots |
| Research Assistant | `backend/app/assistant.py` | Strict context compaction & grounded Q&A via Gemini API or deterministic bio-reasoner |
| Pipeline Orchestrator | `backend/app/pipeline.py` | Executes all 6 stages with per-stage latency telemetry |
| 3D Digital Twin | `frontend/src/components/DnaDigitalTwin3D.jsx` | Procedural B-DNA double helix, ORF halos, pulsing mutation beacons, interactive base picking |

## 3. Data Flow (FASTA -> Insights)
1. User uploads `.fasta` or chooses a curated preset (`TP53`, `HBB`, `BRCA1`, `SARS-CoV-2`).
2. `POST /api/analyze` parses the sequence(s), computes base composition & GC windows, and scans all 6 reading frames.
3. If a reference sequence is supplied, Needleman-Wunsch aligns both sequences and annotates codon/protein effects.
4. `xai_engine` aggregates ORF, Kozak, GC3, CpG, and variant severity signals into additive attributions.
5. `evidence_client` enriches the detected gene locus with external accession IDs and confidence scores.
6. The React UI updates the 3D Digital Twin, charts, mutation diff, XAI audit, and assistant context simultaneously.
