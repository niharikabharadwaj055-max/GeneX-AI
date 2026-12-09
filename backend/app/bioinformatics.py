"""Core DNA sequence parsing, nucleotide analytics, and six-frame ORF detection."""

from __future__ import annotations

import math
import re
from typing import Dict, List, Optional, Tuple

CODON_TABLE: Dict[str, str] = {
    "TTT": "F", "TTC": "F", "TTA": "L", "TTG": "L",
    "CTT": "L", "CTC": "L", "CTA": "L", "CTG": "L",
    "ATT": "I", "ATC": "I", "ATA": "I", "ATG": "M",
    "GTT": "V", "GTC": "V", "GTA": "V", "GTG": "V",
    "TCT": "S", "TCC": "S", "TCA": "S", "TCG": "S",
    "CCT": "P", "CCC": "P", "CCA": "P", "CCG": "P",
    "ACT": "T", "ACC": "T", "ACA": "T", "ACG": "T",
    "GCT": "A", "GCC": "A", "GCA": "A", "GCG": "A",
    "TAT": "Y", "TAC": "Y", "TAA": "*", "TAG": "*",
    "CAT": "H", "CAC": "H", "CAA": "Q", "CAG": "Q",
    "AAT": "N", "AAC": "N", "AAA": "K", "AAG": "K",
    "GAT": "D", "GAC": "D", "GAA": "E", "GAG": "E",
    "TGT": "C", "TGC": "C", "TGA": "*", "TGG": "W",
    "CGT": "R", "CGC": "R", "CGA": "R", "CGG": "R",
    "AGT": "S", "AGC": "S", "AGA": "R", "AGG": "R",
    "GGT": "G", "GGC": "G", "GGA": "G", "GGG": "G",
}

STOP_CODONS = {"TAA", "TAG", "TGA"}

COMPLEMENT_MAP = str.maketrans(
    "ATGCRYSWKMBVDHN",
    "TACGYRSWMKVBHDN",
)

AA_WEIGHTS: Dict[str, float] = {
    "A": 89.09, "R": 174.20, "N": 132.12, "D": 133.10, "C": 121.16,
    "Q": 146.15, "E": 147.13, "G": 75.07, "H": 155.16, "I": 131.17,
    "L": 131.17, "K": 146.19, "M": 149.21, "F": 165.19, "P": 115.13,
    "S": 105.09, "T": 119.12, "W": 204.23, "Y": 181.19, "V": 117.15,
    "X": 110.00, "*": 0.0,
}

KYTE_DOOLITTLE: Dict[str, float] = {
    "I": 4.5, "V": 4.2, "L": 3.8, "F": 2.8, "C": 2.5, "M": 1.9, "A": 1.8,
    "G": -0.4, "T": -0.7, "S": -0.8, "W": -0.9, "Y": -1.3, "P": -1.6,
    "H": -3.2, "E": -3.5, "Q": -3.5, "D": -3.5, "N": -3.5, "K": -3.9, "R": -4.5,
}

AA_PROPERTY: Dict[str, str] = {
    "A": "hydrophobic", "V": "hydrophobic", "I": "hydrophobic", "L": "hydrophobic",
    "M": "hydrophobic", "F": "aromatic", "W": "aromatic", "Y": "aromatic",
    "P": "special", "G": "special", "C": "special",
    "S": "polar", "T": "polar", "N": "polar", "Q": "polar",
    "K": "positive", "R": "positive", "H": "positive",
    "D": "negative", "E": "negative", "*": "stop", "X": "unknown",
}


def parse_fasta(raw_text: str) -> List[Dict[str, str]]:
    """Parse FASTA or raw nucleotide text into normalized records."""
    text = (raw_text or "").strip()
    if not text:
        raise ValueError("Empty sequence input. Provide a FASTA or raw DNA sequence.")

    records: List[Dict[str, str]] = []
    current_header = "Uploaded_Sequence_1"
    seq_chunks: List[str] = []

    for line in text.splitlines():
        stripped = line.strip()
        if not stripped:
            continue
        if stripped.startswith(">"):
            if seq_chunks:
                records.append({
                    "header": current_header,
                    "sequence": _clean_sequence("".join(seq_chunks)),
                })
                seq_chunks = []
            current_header = stripped[1:].strip() or f"Sequence_{len(records) + 1}"
        else:
            seq_chunks.append(stripped)

    if seq_chunks:
        records.append({
            "header": current_header,
            "sequence": _clean_sequence("".join(seq_chunks)),
        })

    if not records or not records[0]["sequence"]:
        raise ValueError("No valid DNA bases (A, T, G, C, N) found in input.")
    return records


def _clean_sequence(seq: str) -> str:
    """Normalize sequence to uppercase DNA bases (converting U -> T)."""
    cleaned = re.sub(r"[^A-Za-z]", "", seq).upper().replace("U", "T")
    invalid = set(cleaned) - set("ATGCRYSWKMBVDHN")
    if invalid:
        raise ValueError(
            f"Invalid characters in DNA sequence: {', '.join(sorted(invalid))}. "
            "Expected standard IUPAC DNA bases."
        )
    if len(cleaned) < 12:
        raise ValueError("Sequence must be at least 12 nucleotides long for analysis.")
    return cleaned


def reverse_complement(seq: str) -> str:
    """Return the reverse complement of an IUPAC DNA sequence."""
    return seq.translate(COMPLEMENT_MAP)[::-1]


def translate_dna(seq: str) -> str:
    """Translate a DNA sequence starting at index 0 using the standard genetic code."""
    aa = []
    limit = len(seq) - (len(seq) % 3)
    for i in range(0, limit, 3):
        codon = seq[i:i + 3]
        aa.append(CODON_TABLE.get(codon, "X"))
    return "".join(aa)


def compute_composition(seq: str) -> Dict[str, object]:
    """Compute nucleotide frequencies, GC/AT content, skews, Tm, and CpG metrics."""
    length = len(seq)
    counts = {
        "A": seq.count("A"),
        "T": seq.count("T"),
        "G": seq.count("G"),
        "C": seq.count("C"),
    }
    ambiguous = length - sum(counts.values())
    gc_count = counts["G"] + counts["C"]
    at_count = counts["A"] + counts["T"]
    known = gc_count + at_count

    gc_pct = round((gc_count / length) * 100.0, 2)
    at_pct = round((at_count / length) * 100.0, 2)

    gc_skew = round((counts["G"] - counts["C"]) / gc_count, 4) if gc_count > 0 else 0.0
    at_skew = round((counts["A"] - counts["T"]) / at_count, 4) if at_count > 0 else 0.0

    # Melting temperature estimate
    if length <= 13:
        tm_c = round(2.0 * at_count + 4.0 * gc_count, 2)
    else:
        # Marmur-Doty / standard salt-adjusted estimate at ~50 mM Na+
        tm_c = round(64.9 + 41.0 * ((gc_count - 16.4) / max(known, 1)), 2)

    # CpG observed/expected ratio
    cpg_obs = sum(1 for i in range(length - 1) if seq[i:i + 2] == "CG")
    cpg_exp = (counts["C"] * counts["G"]) / length if length > 0 else 0.0
    cpg_oe = round(cpg_obs / cpg_exp, 3) if cpg_exp > 0 else 0.0

    # Sliding window GC profile (target ~24-40 bins)
    window = max(15, min(60, length // 24))
    step = max(5, window // 2)
    gc_profile = []
    if length <= window:
        gc_profile.append({
            "start": 1,
            "end": length,
            "midpoint": round(length / 2, 1),
            "gc_pct": gc_pct,
        })
    else:
        for start in range(0, length - window + 1, step):
            sub = seq[start:start + window]
            sub_gc = ((sub.count("G") + sub.count("C")) / len(sub)) * 100.0
            gc_profile.append({
                "start": start + 1,
                "end": start + len(sub),
                "midpoint": round(start + len(sub) / 2, 1),
                "gc_pct": round(sub_gc, 2),
            })

    return {
        "length_bp": length,
        "counts": {**counts, "N_other": ambiguous},
        "percentages": {
            "A": round((counts["A"] / length) * 100.0, 2),
            "T": round((counts["T"] / length) * 100.0, 2),
            "G": round((counts["G"] / length) * 100.0, 2),
            "C": round((counts["C"] / length) * 100.0, 2),
            "N_other": round((ambiguous / length) * 100.0, 2),
        },
        "gc_content_pct": gc_pct,
        "at_content_pct": at_pct,
        "gc_skew": gc_skew,
        "at_skew": at_skew,
        "estimated_tm_c": tm_c,
        "cpg_dinucleotides": cpg_obs,
        "cpg_oe_ratio": cpg_oe,
        "cpg_island_candidate": gc_pct >= 50.0 and cpg_oe >= 0.6 and length >= 200,
        "sliding_window_bp": window,
        "gc_profile": gc_profile,
    }


def _kozak_score(seq: str, atg_idx: int) -> Tuple[float, str]:
    """Evaluate Kozak-like translation initiation context around ATG."""
    score = 0.4
    notes = []
    if atg_idx >= 3:
        minus3 = seq[atg_idx - 3]
        if minus3 in ("A", "G"):
            score += 0.35
            notes.append(f"-3={minus3} (purine match)")
        else:
            notes.append(f"-3={minus3} (non-purine)")
    if atg_idx + 3 < len(seq):
        plus4 = seq[atg_idx + 3]
        if plus4 == "G":
            score += 0.25
            notes.append("+4=G (canonical)")
        else:
            notes.append(f"+4={plus4}")
    return round(min(score, 1.0), 3), ", ".join(notes) or "terminal ATG"


def _protein_metrics(protein: str) -> Dict[str, object]:
    """Compute molecular weight (kDa) and Kyte-Doolittle hydropathy."""
    clean_aa = protein.rstrip("*")
    if not clean_aa:
        return {"molecular_weight_kda": 0.0, "gravy_hydropathy": 0.0}
    total_da = sum(AA_WEIGHTS.get(aa, 110.0) for aa in clean_aa) - 18.015 * max(len(clean_aa) - 1, 0)
    gravy = sum(KYTE_DOOLITTLE.get(aa, 0.0) for aa in clean_aa) / len(clean_aa)
    return {
        "molecular_weight_kda": round(total_da / 1000.0, 2),
        "gravy_hydropathy": round(gravy, 3),
    }


def _gc3_fraction(dna_orf: str) -> float:
    """Calculate fraction of G/C at third codon positions."""
    third_bases = [dna_orf[i + 2] for i in range(0, len(dna_orf) - 2, 3)]
    if not third_bases:
        return 0.0
    gc3 = sum(1 for b in third_bases if b in ("G", "C"))
    return round((gc3 / len(third_bases)) * 100.0, 2)


def detect_six_frame_orfs(
    seq: str,
    min_nt: int = 30,
    include_partial: bool = True,
) -> Dict[str, object]:
    """
    Scan all 6 reading frames (+1, +2, +3, -1, -2, -3) for Open Reading Frames.

    Returns both per-frame translations/tracks and a ranked list of detected ORFs
    with coordinates mapped back to the forward (5'->3') reference strand.
    """
    seq_len = len(seq)
    rev_seq = reverse_complement(seq)
    strands = [("+", seq), ("-", rev_seq)]

    frame_summaries: List[Dict[str, object]] = []
    all_orfs: List[Dict[str, object]] = []
    orf_counter = 1

    for strand, strand_seq in strands:
        for offset in range(3):
            frame_label = f"{strand}{offset + 1}"
            frame_seq = strand_seq[offset:]
            full_translation = translate_dna(frame_seq)

            # Collect non-overlapping longest ORFs per stop-delimited interval,
            # plus nested ATG starts if significantly distinct.
            i = 0
            limit = len(frame_seq) - (len(frame_seq) % 3)
            frame_orf_count = 0

            while i <= limit - 3:
                codon = frame_seq[i:i + 3]
                if codon == "ATG":
                    stop_idx: Optional[int] = None
                    j = i + 3
                    while j <= limit - 3:
                        next_codon = frame_seq[j:j + 3]
                        if next_codon in STOP_CODONS:
                            stop_idx = j + 3
                            break
                        j += 3

                    complete = stop_idx is not None
                    end_in_frame = stop_idx if stop_idx is not None else limit
                    nt_len = end_in_frame - i

                    if nt_len >= min_nt and (complete or include_partial):
                        dna_slice = frame_seq[i:end_in_frame]
                        protein = translate_dna(dna_slice)
                        kozak, kozak_note = _kozak_score(strand_seq, offset + i)
                        gc3 = _gc3_fraction(dna_slice)
                        prot_stats = _protein_metrics(protein)

                        # Map back to 1-based forward strand coordinates
                        strand_start_0 = offset + i
                        strand_end_0 = offset + end_in_frame
                        if strand == "+":
                            fwd_start = strand_start_0 + 1
                            fwd_end = strand_end_0
                        else:
                            fwd_start = seq_len - strand_end_0 + 1
                            fwd_end = seq_len - strand_start_0

                        # Heuristic coding potential score (0-1)
                        length_score = min(1.0, math.log1p(nt_len) / math.log1p(600))
                        completeness_bonus = 0.2 if complete else 0.05
                        gc3_bonus = 0.15 if 40.0 <= gc3 <= 75.0 else 0.06
                        coding_score = round(
                            min(0.99, 0.45 * length_score + 0.20 * kozak + completeness_bonus + gc3_bonus),
                            3,
                        )

                        aa_clean = protein.rstrip("*")
                        all_orfs.append({
                            "orf_id": f"ORF_{orf_counter:02d}",
                            "frame": frame_label,
                            "strand": strand,
                            "start_bp": fwd_start,
                            "end_bp": fwd_end,
                            "length_nt": nt_len,
                            "length_aa": len(aa_clean),
                            "complete": complete,
                            "start_codon": "ATG",
                            "stop_codon": dna_slice[-3:] if complete else "NONE (3'-partial)",
                            "kozak_score": kozak,
                            "kozak_context": kozak_note,
                            "gc3_pct": gc3,
                            "coding_score": coding_score,
                            "molecular_weight_kda": prot_stats["molecular_weight_kda"],
                            "gravy_hydropathy": prot_stats["gravy_hydropathy"],
                            "dna_preview": dna_slice[:60] + ("..." if len(dna_slice) > 60 else ""),
                            "protein_sequence": protein,
                        })
                        orf_counter += 1
                        frame_orf_count += 1

                        # Advance past this stop codon to avoid redundant sub-ORFs in same stop block
                        i = end_in_frame
                        continue
                i += 3

            frame_summaries.append({
                "frame": frame_label,
                "strand": strand,
                "offset": offset,
                "aa_length": len(full_translation),
                "stop_codons_count": full_translation.count("*"),
                "start_codons_count": full_translation.count("M"),
                "orf_count": frame_orf_count,
                "translation_preview": full_translation[:90] + ("..." if len(full_translation) > 90 else ""),
                "full_translation": full_translation,
            })

    # Rank ORFs by coding score and nucleotide length
    all_orfs.sort(key=lambda o: (o["complete"], o["coding_score"], o["length_nt"]), reverse=True)
    for idx, orf in enumerate(all_orfs, start=1):
        orf["rank"] = idx

    return {
        "min_orf_nt": min_nt,
        "total_orfs_detected": len(all_orfs),
        "frames": frame_summaries,
        "orfs": all_orfs,
        "top_orf": all_orfs[0] if all_orfs else None,
    }
