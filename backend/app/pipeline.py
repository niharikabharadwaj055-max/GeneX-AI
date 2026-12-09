"""End-to-end GeneX AI DNA analysis pipeline orchestrator."""

from __future__ import annotations

import time
from typing import Dict, Optional

from .alignment import compare_sequences
from .bioinformatics import compute_composition, detect_six_frame_orfs, parse_fasta
from .evidence_client import gather_evidence
from .xai_engine import generate_xai_report


def run_analysis(
    sample_fasta: str,
    reference_fasta: Optional[str] = None,
    gene_hint: Optional[str] = None,
    min_orf_nt: int = 30,
    live_lookup: bool = True,
) -> Dict[str, object]:
    """Execute full DNA sequence analysis pipeline with step-level timing."""
    t_total = time.perf_counter()
    steps = []

    # Step 1: Parse FASTA
    t0 = time.perf_counter()
    sample_records = parse_fasta(sample_fasta)
    primary = sample_records[0]
    seq = primary["sequence"]
    header = primary["header"]

    ref_seq: Optional[str] = None
    ref_header: Optional[str] = None
    if reference_fasta and reference_fasta.strip():
        ref_records = parse_fasta(reference_fasta)
        ref_header = ref_records[0]["header"]
        ref_seq = ref_records[0]["sequence"]
    elif len(sample_records) >= 2:
        # Support multi-FASTA upload where 1st = ref, 2nd = sample or vice versa
        ref_header = sample_records[1]["header"]
        ref_seq = sample_records[1]["sequence"]

    steps.append({
        "step": "FASTA Parsing & Validation",
        "status": "completed",
        "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
        "detail": f"Parsed {len(seq)} bp ({header})" + (f" + reference {len(ref_seq)} bp" if ref_seq else ""),
    })

    # Step 2: Nucleotide Composition & GC Profile
    t0 = time.perf_counter()
    composition = compute_composition(seq)
    steps.append({
        "step": "Nucleotide Composition & GC Windowing",
        "status": "completed",
        "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
        "detail": f"GC={composition['gc_content_pct']}%, Tm={composition['estimated_tm_c']} °C",
    })

    # Step 3: Six-Frame ORF Detection
    t0 = time.perf_counter()
    orf_analysis = detect_six_frame_orfs(seq, min_nt=max(18, min_orf_nt))
    top_orf = orf_analysis.get("top_orf")
    steps.append({
        "step": "Six-Frame Translation & ORF Detection",
        "status": "completed",
        "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
        "detail": f"{orf_analysis['total_orfs_detected']} ORF(s) detected" + (f"; top={top_orf['orf_id']} ({top_orf['frame']})" if top_orf else ""),
    })

    # Step 4: Reference Alignment & Mutation Calling
    t0 = time.perf_counter()
    comparison = None
    if ref_seq:
        # Infer coding offset from reference's first ATG if in-frame ORF exists
        ref_orfs = detect_six_frame_orfs(ref_seq, min_nt=max(18, min_orf_nt))
        coding_offset = 0
        if ref_orfs.get("top_orf") and ref_orfs["top_orf"]["strand"] == "+":
            coding_offset = (int(ref_orfs["top_orf"]["start_bp"]) - 1) % 3
        comparison = compare_sequences(ref_seq, seq, coding_offset_0=coding_offset)
        comparison["reference_header"] = ref_header
        steps.append({
            "step": "Reference Alignment & Mutation Calling",
            "status": "completed",
            "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
            "detail": f"Identity={comparison['identity_pct']}%, {comparison['total_mutations']} variant(s) called",
        })
    else:
        steps.append({
            "step": "Reference Alignment & Mutation Calling",
            "status": "skipped",
            "duration_ms": 0.0,
            "detail": "No reference FASTA supplied; single-sequence characterization mode",
        })

    # Step 5: Explainable AI Attribution
    t0 = time.perf_counter()
    xai_report = generate_xai_report(composition, orf_analysis, comparison)
    steps.append({
        "step": "Explainable AI Attribution",
        "status": "completed",
        "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
        "detail": f"Coding potential={xai_report['coding_potential']['score']}",
    })

    # Step 6: Evidence Retrieval (NCBI / Ensembl / UniProt / ClinVar)
    t0 = time.perf_counter()
    evidence = gather_evidence(
        header=header,
        orf_analysis=orf_analysis,
        comparison=comparison,
        gene_hint=gene_hint,
        live_lookup=live_lookup,
    )
    steps.append({
        "step": "Biological Database Evidence Retrieval",
        "status": "completed",
        "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
        "detail": f"{evidence['evidence_count']} evidence record(s) for {evidence['detected_gene']}",
    })

    # Build lightweight sequence array for 3D Digital Twin rendering (cap at 450 bp slice or full if <= 600)
    twin_sequence = seq[:600]

    return {
        "header": header,
        "sequence": twin_sequence,
        "sequence_truncated_for_3d": len(seq) > 600,
        "full_length_bp": len(seq),
        "pipeline_steps": steps,
        "total_duration_ms": round((time.perf_counter() - t_total) * 1000, 2),
        "composition": composition,
        "orf_analysis": orf_analysis,
        "comparison": comparison,
        "xai_report": xai_report,
        "evidence": evidence,
    }
