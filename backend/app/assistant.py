"""Grounded AI Research Assistant for DNA analysis interpretation."""

from __future__ import annotations

import json
import os
import urllib.error
import urllib.request
from typing import Dict, List, Optional


def answer_question(question: str, analysis: Dict[str, object]) -> Dict[str, object]:
    """
    Answer user questions strictly grounded in the current sequence analysis results.
    Uses Gemini API when GEMINI_API_KEY is available and reachable; otherwise uses
    the deterministic grounded reasoning engine.
    """
    q = (question or "").strip()
    if not q:
        raise ValueError("Question cannot be empty.")

    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if api_key:
        llm_reply = _try_gemini_grounded(q, analysis, api_key)
        if llm_reply:
            return llm_reply

    return _deterministic_grounded_answer(q, analysis)


def _compact_context(analysis: Dict[str, object]) -> Dict[str, object]:
    """Extract concise factual context from the full analysis payload."""
    comp = analysis.get("composition", {})
    orfs = analysis.get("orf_analysis", {})
    cmp_res = analysis.get("comparison")
    xai = analysis.get("xai_report", {})
    ev = analysis.get("evidence", {})

    top_orfs = [
        {
            "id": o["orf_id"],
            "frame": o["frame"],
            "span": f"{o['start_bp']}..{o['end_bp']} bp",
            "nt": o["length_nt"],
            "aa": o["length_aa"],
            "complete": o["complete"],
            "coding_score": o["coding_score"],
            "kozak_score": o["kozak_score"],
            "gc3_pct": o["gc3_pct"],
        }
        for o in (orfs.get("orfs") or [])[:5]
    ]

    mutations = []
    if cmp_res:
        mutations = [
            {
                "id": m["id"],
                "type": m["type"],
                "hgvs": m["hgvs_dna"],
                "aa_change": m["aa_change"],
                "consequence": m["consequence"],
                "severity": m["severity"],
                "rationale": m["rationale"],
            }
            for m in (cmp_res.get("mutations") or [])[:10]
        ]

    return {
        "header": analysis.get("header"),
        "detected_gene": ev.get("detected_gene"),
        "composition": {
            "length_bp": comp.get("length_bp"),
            "gc_content_pct": comp.get("gc_content_pct"),
            "at_content_pct": comp.get("at_content_pct"),
            "estimated_tm_c": comp.get("estimated_tm_c"),
            "cpg_oe_ratio": comp.get("cpg_oe_ratio"),
            "counts": comp.get("counts"),
        },
        "total_orfs": orfs.get("total_orfs_detected"),
        "top_orfs": top_orfs,
        "alignment_identity_pct": cmp_res.get("identity_pct") if cmp_res else None,
        "mutations": mutations,
        "xai_coding_potential": xai.get("coding_potential"),
        "xai_variant_impact": xai.get("variant_impact"),
        "evidence_ids": [
            {"database": r["database"], "id": r["reference_id"], "confidence": r["confidence"]}
            for r in (ev.get("records") or [])
        ],
    }


def _try_gemini_grounded(question: str, analysis: Dict[str, object], api_key: str) -> Optional[Dict[str, object]]:
    """Query Gemini API with strict grounding in the analysis JSON."""
    ctx = _compact_context(analysis)
    system_prompt = (
        "You are GeneX AI Research Assistant, an expert computational biologist. "
        "Answer ONLY using facts present in the provided DNA analysis JSON and standard molecular biology. "
        "Cite exact coordinates, percentages, ORF IDs, HGVS variants, and database accession IDs from the JSON. "
        "Be concise, clear, and structured for a scientific demo."
    )
    payload = {
        "contents": [
            {
                "role": "user",
                "parts": [
                    {
                        "text": f"{system_prompt}\n\nANALYSIS_CONTEXT:\n{json.dumps(ctx, indent=2)}\n\nUSER_QUESTION:\n{question}"
                    }
                ],
            }
        ],
        "generationConfig": {"temperature": 0.2, "maxOutputTokens": 600},
    }
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=8.0) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        text = data["candidates"][0]["content"]["parts"][0]["text"]
        citations = [f"{r['database']}: {r['reference_id']}" for r in (analysis.get("evidence", {}).get("records") or [])[:4]]
        return {
            "answer": text,
            "mode": "Gemini Grounded LLM",
            "citations": citations,
        }
    except (urllib.error.URLError, KeyError, IndexError, TimeoutError, ValueError, OSError):
        return None


def _deterministic_grounded_answer(question: str, analysis: Dict[str, object]) -> Dict[str, object]:
    """Generate a precise, grounded explanation directly from computed analysis metrics."""
    ql = question.lower()
    comp = analysis.get("composition", {})
    orfs_data = analysis.get("orf_analysis", {})
    orfs: List[Dict[str, object]] = orfs_data.get("orfs") or []
    top_orf = orfs_data.get("top_orf")
    cmp_res = analysis.get("comparison")
    xai = analysis.get("xai_report", {})
    ev = analysis.get("evidence", {})
    ev_records = ev.get("records") or []

    citations = [f"{r['database']}: {r['reference_id']}" for r in ev_records[:4]]
    parts: List[str] = []

    if any(k in ql for k in ("gc", "melting", "tm", "nucleotide", "composition", "cpg", "stability", "base")):
        counts = comp.get("counts", {})
        parts.append(
            f"**Nucleotide & Thermal Profile (`{analysis.get('header')}`):**\n"
            f"- Length: **{comp.get('length_bp')} bp** (A: {counts.get('A')}, T: {counts.get('T')}, G: {counts.get('G')}, C: {counts.get('C')})\n"
            f"- **GC Content:** **{comp.get('gc_content_pct')}%** vs. AT Content: {comp.get('at_content_pct')}%\n"
            f"- **Estimated Melting Temperature ($T_m$):** **{comp.get('estimated_tm_c')} °C** (higher GC strengthens triple hydrogen-bond stacking)\n"
            f"- **CpG O/E Ratio:** **{comp.get('cpg_oe_ratio')}** ({comp.get('cpg_dinucleotides')} CpG sites; island candidate: `{comp.get('cpg_island_candidate')}`)"
        )

    if any(k in ql for k in ("orf", "frame", "reading", "protein", "translation", "coding", "kozak", "start", "stop")):
        if top_orf:
            parts.append(
                f"**Six-Frame ORF & Coding Analysis:**\n"
                f"- Total ORFs detected across all 6 frames (`+1..+3`, `-1..-3`): **{orfs_data.get('total_orfs_detected')}**\n"
                f"- Top-ranked ORF: **{top_orf['orf_id']}** in frame **`{top_orf['frame']}`** spanning **{top_orf['start_bp']}–{top_orf['end_bp']} bp** "
                f"({top_orf['length_nt']} nt / **{top_orf['length_aa']} aa**, MW ~{top_orf['molecular_weight_kda']} kDa)\n"
                f"- Initiation & Wobble Signals: Kozak score **{top_orf['kozak_score']}** ({top_orf['kozak_context']}), GC3 = **{top_orf['gc3_pct']}%**, "
                f"stop codon = `{top_orf['stop_codon']}`\n"
                f"- XAI Coding Potential: **{xai.get('coding_potential', {}).get('score')}** ({xai.get('coding_potential', {}).get('label')})"
            )
        else:
            parts.append("No open reading frames exceeding the minimum threshold were detected across the 6 reading frames.")

    if any(k in ql for k in ("mutat", "variant", "snp", "indel", "frameshift", "pathogenic", "why", "xai", "explain", "impact", "risk", "compare", "diff")):
        if cmp_res and cmp_res.get("mutations"):
            muts = cmp_res["mutations"]
            vi = xai.get("variant_impact") or {}
            mut_lines = "\n".join(
                f"  - **{m['id']} ({m['type']})**: `{m['hgvs_dna']}` -> `{m['aa_change']}` | **{m['consequence']}** [{m['severity']}]: {m['rationale']}"
                for m in muts[:5]
            )
            attr_lines = "\n".join(
                f"  - `{a['feature']}` (`{a['observed_value']}`): **+{a['contribution']}**" if float(a["contribution"]) >= 0
                else f"  - `{a['feature']}`: **{a['contribution']}**"
                for a in (vi.get("attributions") or [])
            )
            parts.append(
                f"**Mutation & Explainable AI Risk Breakdown:**\n"
                f"- Reference Alignment Identity: **{cmp_res.get('identity_pct')}%** ({cmp_res.get('total_mutations')} variant(s))\n"
                f"{mut_lines}\n"
                f"- **Overall Impact Score:** **{vi.get('overall_risk_score')}** — *{vi.get('classification')}* (Confidence: {vi.get('confidence')})\n"
                f"- **Top XAI Feature Attributions:**\n{attr_lines}"
            )
        elif cmp_res:
            parts.append(
                f"The uploaded sequence aligned with **{cmp_res.get('identity_pct')}% identity** to the reference and has **0 mutations**."
            )
        else:
            cp = xai.get("coding_potential", {})
            attr_lines = "\n".join(
                f"  - `{a['feature']}` (`{a['observed_value']}`): **{a['contribution']:+}** — {a['explanation']}"
                for a in (cp.get("attributions") or [])[:4]
            )
            parts.append(
                f"**Explainable AI Coding Analysis (No Reference Sequence Provided):**\n"
                f"- Coding Potential Score: **{cp.get('score')}** ({cp.get('label')})\n"
                f"{attr_lines}"
            )

    if any(k in ql for k in ("evidence", "database", "ncbi", "ensembl", "clinvar", "uniprot", "cite", "reference", "source")):
        ev_lines = "\n".join(
            f"  - **{r['database']}** (`{r['reference_id']}`, conf={r['confidence']}): {r['title']}"
            for r in ev_records[:5]
        )
        parts.append(
            f"**Evidence-Backed Database Citations (Gene: `{ev.get('detected_gene')}`):**\n{ev_lines}"
        )

    # Default comprehensive executive summary if question was broad
    if not parts:
        vi = xai.get("variant_impact")
        summary_mut = (
            f"Alignment found **{cmp_res['total_mutations']} mutation(s)** (impact score **{vi['overall_risk_score']}** — {vi['classification']})."
            if (cmp_res and vi)
            else "Upload or select a reference sequence to unlock mutation diffing."
        )
        orf_line = (
            f"Top ORF is **{top_orf['orf_id']}** in frame `{top_orf['frame']}` ({top_orf['length_nt']} nt / {top_orf['length_aa']} aa, coding score {top_orf['coding_score']})."
            if top_orf
            else "No significant ORFs detected."
        )
        parts.append(
            f"**Grounded Analysis Summary for `{analysis.get('header')}`:**\n"
            f"- **Composition:** {comp.get('length_bp')} bp, **{comp.get('gc_content_pct')}% GC**, estimated $T_m$ **{comp.get('estimated_tm_c')} °C**.\n"
            f"- **Six-Frame ORFs:** {orfs_data.get('total_orfs_detected')} detected. {orf_line}\n"
            f"- **Variants & XAI:** {summary_mut}\n"
            f"- **Detected Gene Context:** `{ev.get('detected_gene')}` backed by {ev.get('evidence_count')} database/algorithmic evidence records."
        )

    return {
        "answer": "\n\n".join(parts),
        "mode": "GeneX Grounded Bio-Reasoner (Deterministic)",
        "citations": citations,
    }
