"""Explainable AI (XAI) scoring and feature attribution engine."""

from __future__ import annotations

from typing import Dict, List, Optional


def generate_xai_report(
    composition: Dict[str, object],
    orf_analysis: Dict[str, object],
    comparison: Optional[Dict[str, object]] = None,
) -> Dict[str, object]:
    """
    Produce transparent, additive feature attributions and reasoning chains
    explaining both coding-potential predictions and mutation impact scores.
    """
    top_orf = orf_analysis.get("top_orf")
    seq_len = int(composition["length_bp"])
    gc_pct = float(composition["gc_content_pct"])
    cpg_oe = float(composition["cpg_oe_ratio"])

    # --- 1. Coding Potential Attribution ---
    coding_base = 0.25
    coding_factors: List[Dict[str, object]] = []

    if top_orf:
        orf_nt = int(top_orf["length_nt"])
        kozak = float(top_orf["kozak_score"])
        gc3 = float(top_orf["gc3_pct"])
        complete = bool(top_orf["complete"])

        len_contrib = round(min(0.32, (orf_nt / 300.0) * 0.24), 3)
        coding_factors.append({
            "feature": "Longest ORF Span",
            "observed_value": f"{orf_nt} nt ({top_orf['length_aa']} aa) in frame {top_orf['frame']}",
            "contribution": len_contrib,
            "direction": "positive" if len_contrib >= 0.08 else "neutral",
            "explanation": "Longer uninterrupted open reading frames strongly reduce the probability of occurring by random chance (stop codons appear ~1 in 21 codons).",
        })

        kozak_contrib = round((kozak - 0.5) * 0.28, 3)
        coding_factors.append({
            "feature": "Kozak Initiation Context",
            "observed_value": f"{kozak} ({top_orf['kozak_context']})",
            "contribution": kozak_contrib,
            "direction": "positive" if kozak_contrib > 0 else "negative",
            "explanation": "Eukaryotic ribosomes preferentially initiate translation at ATG codons flanked by purines (A/G) at -3 and G at +4.",
        })

        complete_contrib = 0.14 if complete else -0.04
        coding_factors.append({
            "feature": "Start-to-Stop Integrity",
            "observed_value": f"ATG -> {top_orf['stop_codon']}",
            "contribution": complete_contrib,
            "direction": "positive" if complete else "negative",
            "explanation": "A complete ORF bounded by both an initiation ATG and an in-frame stop codon supports an intact coding region." if complete else "Partial 3' run-off ORF lacks an observed stop codon within this fragment.",
        })

        gc3_contrib = 0.11 if 42.0 <= gc3 <= 76.0 else -0.02
        coding_factors.append({
            "feature": "Codon Wobble GC3 Bias",
            "observed_value": f"{gc3}% GC at 3rd codon position",
            "contribution": gc3_contrib,
            "direction": "positive" if gc3_contrib > 0 else "negative",
            "explanation": "Vertebrate and GC-rich coding exons typically exhibit elevated GC3 wobble enrichment compared to non-coding introns.",
        })
    else:
        coding_factors.append({
            "feature": "ORF Absence",
            "observed_value": "0 ORFs >= threshold detected",
            "contribution": -0.18,
            "direction": "negative",
            "explanation": "No open reading frame above the minimum length threshold was detected across all 6 frames.",
        })

    cpg_contrib = 0.06 if cpg_oe >= 0.6 else 0.0
    coding_factors.append({
        "feature": "CpG & GC Composition",
        "observed_value": f"GC={gc_pct}%, CpG O/E={cpg_oe}",
        "contribution": cpg_contrib,
        "direction": "positive" if cpg_contrib > 0 else "neutral",
        "explanation": "Elevated CpG observed/expected ratio frequently correlates with promoter-adjacent or exonic regions.",
    })

    raw_coding = coding_base + sum(float(f["contribution"]) for f in coding_factors)
    coding_prob = round(max(0.05, min(0.98, raw_coding)), 3)

    # --- 2. Variant Impact Attribution (if reference comparison available) ---
    variant_assessment: Optional[Dict[str, object]] = None
    if comparison:
        muts = comparison.get("mutations", [])
        if not muts:
            variant_assessment = {
                "overall_risk_score": 0.02,
                "classification": "Reference-Concordant (No Variants)",
                "confidence": 0.96,
                "base_prior": 0.02,
                "attributions": [{
                    "feature": "Sequence Identity",
                    "observed_value": f"{comparison['identity_pct']}% identity",
                    "contribution": 0.0,
                    "direction": "neutral",
                    "explanation": "Uploaded sample matches the reference sequence without nucleotide substitutions or indels.",
                }],
                "reasoning_steps": [
                    f"Aligned {seq_len} bp sample against reference with {comparison['identity_pct']}% identity.",
                    "Zero SNPs, insertions, or deletions detected; predicted functional impact is minimal.",
                ],
            }
        else:
            var_base = 0.15
            var_attrs: List[Dict[str, object]] = []
            reasoning: List[str] = [
                f"Global alignment identified {len(muts)} variant(s) across {comparison['alignment_length']} aligned positions ({comparison['identity_pct']}% identity)."
            ]

            critical_count = sum(1 for m in muts if m["severity"] == "Critical")
            high_count = sum(1 for m in muts if m["severity"] == "High")
            mod_count = sum(1 for m in muts if m["severity"] == "Moderate")
            cpg_hits = sum(1 for m in muts if m.get("cpg_context"))
            frameshift_hits = sum(1 for m in muts if "Frameshift" in str(m["consequence"]))
            nonsense_hits = sum(1 for m in muts if "Nonsense" in str(m["consequence"]))

            if frameshift_hits or nonsense_hits:
                c_val = min(0.45, 0.35 * (frameshift_hits + nonsense_hits))
                var_attrs.append({
                    "feature": "Truncating / Frameshift Disruption",
                    "observed_value": f"{frameshift_hits} frameshift, {nonsense_hits} nonsense",
                    "contribution": round(c_val, 3),
                    "direction": "positive",
                    "explanation": "Frameshifts and premature stop codons typically trigger nonsense-mediated decay (NMD) or loss of essential C-terminal protein domains.",
                })
                reasoning.append("Detected protein-truncating / frameshift alteration(s), which carry the highest prior probability of loss-of-function.")

            if high_count > (frameshift_hits + nonsense_hits):
                nc_missense = high_count - (frameshift_hits + nonsense_hits)
                c_val = min(0.35, 0.26 * nc_missense)
                var_attrs.append({
                    "feature": "Non-conservative Amino Acid Shift",
                    "observed_value": f"{nc_missense} physicochemical class-changing missense",
                    "contribution": round(c_val, 3),
                    "direction": "positive",
                    "explanation": "Substitutions changing side-chain charge, polarity, or hydrophobicity alter folding energy and active-site electrostatics.",
                })
                reasoning.append("Non-conservative missense substitution(s) alter residue charge/polarity class.")

            if mod_count > 0:
                c_val = min(0.18, 0.12 * mod_count)
                var_attrs.append({
                    "feature": "Conservative Missense Substitution",
                    "observed_value": f"{mod_count} conservative missense",
                    "contribution": round(c_val, 3),
                    "direction": "positive",
                    "explanation": "Same-class amino acid changes can still modulate local steric packing or motif binding.",
                })

            if cpg_hits > 0:
                var_attrs.append({
                    "feature": "CpG Methylation Hotspot Context",
                    "observed_value": f"{cpg_hits} variant(s) in CpG dinucleotide",
                    "contribution": 0.12,
                    "direction": "positive",
                    "explanation": "5-methylcytosine deamination at CpG sites is a well-established mutational hotspot mechanism in human disease genes (e.g. TP53).",
                })
                reasoning.append("Variant overlaps a CpG dinucleotide hotspot, consistent with spontaneous deamination transitions.")

            if top_orf:
                in_orf = sum(
                    1 for m in muts
                    if int(top_orf["start_bp"]) <= int(m["ref_pos"]) <= int(top_orf["end_bp"])
                )
                if in_orf > 0:
                    var_attrs.append({
                        "feature": "Primary ORF Overlap",
                        "observed_value": f"{in_orf} variant(s) inside {top_orf['orf_id']} ({top_orf['frame']})",
                        "contribution": 0.14,
                        "direction": "positive",
                        "explanation": "Mutations falling inside the highest-scoring open reading frame directly affect the translated polypeptide.",
                    })
                    reasoning.append(f"{in_orf} variant(s) fall directly inside the dominant coding frame {top_orf['frame']}.")

            raw_risk = var_base + sum(float(a["contribution"]) for a in var_attrs)
            risk_score = round(max(0.05, min(0.97, raw_risk)), 3)
            if risk_score >= 0.72:
                label = "High Functional Impact (Likely Pathogenic Candidate)"
            elif risk_score >= 0.42:
                label = "Moderate Impact (Variant of Uncertain / Functional Significance)"
            else:
                label = "Low Functional Impact (Likely Benign / Tolerated)"

            variant_assessment = {
                "overall_risk_score": risk_score,
                "classification": label,
                "confidence": round(min(0.95, 0.72 + (0.15 if seq_len >= 120 else 0.05) + (0.08 if top_orf else 0.0)), 2),
                "base_prior": var_base,
                "attributions": var_attrs,
                "reasoning_steps": reasoning,
            }

    # Confidence calibration summary
    confidence_notes = []
    conf = 0.70
    if seq_len >= 150:
        conf += 0.12
        confidence_notes.append(f"Adequate fragment length ({seq_len} bp) improves ORF & composition stability.")
    else:
        confidence_notes.append(f"Short fragment ({seq_len} bp) limits long-range ORF context.")
    if top_orf and top_orf["complete"]:
        conf += 0.08
        confidence_notes.append("Complete start-to-stop ORF observed.")
    if comparison:
        conf += 0.05
        confidence_notes.append("Direct reference sequence alignment available for variant calling.")

    return {
        "model_architecture": "GeneX-XAI v1.0 (Additive Bio-Feature Attribution + Rule-Grounded Reasoning)",
        "coding_potential": {
            "score": coding_prob,
            "label": "High Coding Potential" if coding_prob >= 0.65 else ("Moderate Coding Potential" if coding_prob >= 0.42 else "Low / Non-coding Likelihood"),
            "base_prior": coding_base,
            "attributions": coding_factors,
        },
        "variant_impact": variant_assessment,
        "confidence_calibration": {
            "overall_confidence": round(min(0.96, conf), 2),
            "factors": confidence_notes,
        },
    }
