# GeneX AI — Explainable DNA Digital Twin & Mutation Explorer

**GeneX AI** is an advanced, hackathon-ready AI-powered DNA and gene analysis platform combining deterministic computational biology, WebGL 3D molecular visualization, transparent Explainable AI (XAI), biological database evidence retrieval, and a sequence-grounded AI Research Assistant.

## Key Capabilities

1. **Interactive DNA Digital Twin (`Three.js` / WebGL)**
   - Procedurally constructs a 3D B-DNA double helix from the uploaded FASTA sequence.
   - Rotate, zoom, pan, and click individual base pairs to inspect H-bond pairing, codon/ORF overlap, and mutation status.
   - Highlights detected ORFs and pulses red beacons at mutation loci.
2. **Real-Time Bioinformatics Pipeline**
   - FASTA parsing & IUPAC validation, nucleotide composition (`A, T, G, C`), sliding-window GC% curve, $T_m$ melting temperature, GC/AT skew, and CpG O/E ratio.
   - **Six-Frame ORF Detection** (`+1, +2, +3, -1, -2, -3`) using NCBI Standard Genetic Code (`transl_table=1`), Kozak initiation context scoring, GC3 wobble bias, and molecular weight calculation.
3. **Visual Mutation Explorer**
   - Global pairwise alignment (Needleman-Wunsch) comparing Reference vs. Uploaded Sample.
   - Calls SNPs, insertions, and deletions with HGVS DNA notation, codon shifts, amino-acid changes, and physicochemical consequence classification (`Synonymous`, `Missense`, `Nonsense`, `Frameshift`).
4. **Explainable AI (XAI)**
   - Additive bio-feature attribution breakdown showing exact prior + feature contributions for both **Coding Potential** and **Variant Impact**, accompanied by a step-by-step reasoning audit and confidence calibration.
5. **Evidence-Backed Database Integration**
   - Connects to **NCBI E-utilities**, **Ensembl REST**, and **UniProtKB REST** (with curated offline biological snapshots and ClinVar annotations as deterministic fallback).
6. **Grounded AI Research Assistant**
   - Answers questions strictly grounded in the computed analysis metrics and database accessions (supports `GEMINI_API_KEY` for Gemini LLM synthesis, plus a built-in deterministic bio-reasoner for 100% offline demos).
7. **Sequence Toolkit (added)**
   - Reverse-complement export, six-frame translation preview, restriction-enzyme recognition-site mapping, and custom IUPAC motif scanning.

## Quick Start

### Prerequisites
- Python 3.10+ (zero external Python packages required!)
- Node.js 18+ and npm

### 1. Run Backend API
```bash
python backend/server.py
```
Runs on `http://127.0.0.1:8000` (optional: set `GEMINI_API_KEY` for live Gemini LLM assistant responses).

### 2. Run Frontend UI
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### One-Command Launch
- Windows PowerShell: `.\start_dev.ps1`
- macOS/Linux: `./start_dev.sh`

### Sequence Toolkit API

`POST /api/toolkit` accepts `{ "sequence_fasta": ">sample\nATG...", "custom_motif": "GAATTC" }`. The custom motif supports IUPAC DNA symbols and reports 1-based match positions.

## Run Unit Tests
```bash
python -m unittest discover -s backend/tests -v
```
