"""Sequence alignment and mutation explorer engine (Reference vs. Sample)."""

from __future__ import annotations

from difflib import SequenceMatcher
from typing import Dict, List, Optional, Tuple

from .bioinformatics import AA_PROPERTY, CODON_TABLE


def needleman_wunsch(ref: str, query: str, match: int = 2, mismatch: int = -1, gap: int = -2) -> Tuple[str, str]:
    """Perform global sequence alignment via Needleman-Wunsch (with fast SequenceMatcher fallback for >1800 bp)."""
    n, m = len(ref), len(query)
    if n * m > 1800 * 1800:
        return _matcher_align(ref, query)

    # Standard DP table
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        dp[i][0] = i * gap
    for j in range(1, m + 1):
        dp[0][j] = j * gap

    for i in range(1, n + 1):
        r_ch = ref[i - 1]
        row_curr = dp[i]
        row_prev = dp[i - 1]
        for j in range(1, m + 1):
            diag = row_prev[j - 1] + (match if r_ch == query[j - 1] else mismatch)
            up = row_prev[j] + gap
            left = row_curr[j - 1] + gap
            row_curr[j] = diag if (diag >= up and diag >= left) else (up if up >= left else left)

    # Traceback
    aligned_ref: List[str] = []
    aligned_qry: List[str] = []
    i, j = n, m
    while i > 0 or j > 0:
        if i > 0 and j > 0:
            score = match if ref[i - 1] == query[j - 1] else mismatch
            if dp[i][j] == dp[i - 1][j - 1] + score:
                aligned_ref.append(ref[i - 1])
                aligned_qry.append(query[j - 1])
                i -= 1
                j -= 1
                continue
        if i > 0 and dp[i][j] == dp[i - 1][j] + gap:
            aligned_ref.append(ref[i - 1])
            aligned_qry.append("-")
            i -= 1
        else:
            aligned_ref.append("-")
            aligned_qry.append(query[j - 1])
            j -= 1

    return "".join(reversed(aligned_ref)), "".join(reversed(aligned_qry))


def _matcher_align(ref: str, query: str) -> Tuple[str, str]:
    """Fast alignment fallback using difflib opcodes for very long sequences."""
    sm = SequenceMatcher(None, ref, query, autojunk=False)
    a_ref: List[str] = []
    a_qry: List[str] = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            a_ref.append(ref[i1:i2])
            a_qry.append(query[j1:j2])
        elif tag == "replace":
            r_seg, q_seg = ref[i1:i2], query[j1:j2]
            max_l = max(len(r_seg), len(q_seg))
            a_ref.append(r_seg.ljust(max_l, "-"))
            a_qry.append(q_seg.ljust(max_l, "-"))
        elif tag == "delete":
            a_ref.append(ref[i1:i2])
            a_qry.append("-" * (i2 - i1))
        elif tag == "insert":
            a_ref.append("-" * (j2 - j1))
            a_qry.append(query[j1:j2])
    return "".join(a_ref), "".join(a_qry)


def _classify_aa_change(ref_aa: str, alt_aa: str) -> Tuple[str, str, str]:
    """Classify amino acid substitution severity and biological note."""
    if ref_aa == alt_aa:
        return "Synonymous", "Low", f"Silent change (p.{ref_aa}={ref_aa}); preserves amino acid."
    if alt_aa == "*":
        return "Nonsense", "Critical", f"Introduces premature stop codon ({ref_aa} -> STOP); truncates protein."
    if ref_aa == "*":
        return "Stop-Loss", "High", "Eliminates canonical stop codon; causes C-terminal readthrough."

    prop_ref = AA_PROPERTY.get(ref_aa, "unknown")
    prop_alt = AA_PROPERTY.get(alt_aa, "unknown")
    if prop_ref != prop_alt:
        return (
            "Missense (Non-conservative)",
            "High",
            f"Physicochemical class shift: {prop_ref} ({ref_aa}) -> {prop_alt} ({alt_aa}).",
        )
    return (
        "Missense (Conservative)",
        "Moderate",
        f"Same physicochemical class ({prop_ref}): {ref_aa} -> {alt_aa}.",
    )


def compare_sequences(
    reference_seq: str,
    sample_seq: str,
    coding_offset_0: int = 0,
) -> Dict[str, object]:
    """
    Align sample sequence against reference sequence, call SNPs & indels,
    compute identity statistics, and annotate codon/protein consequences.
    """
    a_ref, a_qry = needleman_wunsch(reference_seq, sample_seq)
    aln_len = len(a_ref)

    matches = 0
    mismatches = 0
    gaps = 0
    match_line: List[str] = []

    for r_ch, q_ch in zip(a_ref, a_qry):
        if r_ch == "-" or q_ch == "-":
            gaps += 1
            match_line.append(" ")
        elif r_ch == q_ch:
            matches += 1
            match_line.append("|")
        else:
            mismatches += 1
            match_line.append("*")

    identity_pct = round((matches / aln_len) * 100.0, 2) if aln_len > 0 else 0.0

    # Extract discrete mutation events
    mutations: List[Dict[str, object]] = []
    ref_pos = 0
    qry_pos = 0
    idx = 0
    mut_counter = 1

    while idx < aln_len:
        r_ch = a_ref[idx]
        q_ch = a_qry[idx]

        if r_ch == q_ch:
            ref_pos += 1
            qry_pos += 1
            idx += 1
            continue

        # SNP
        if r_ch != "-" and q_ch != "-":
            ref_pos += 1
            qry_pos += 1
            mut = _annotate_snp(
                mut_id=f"VAR_{mut_counter:02d}",
                ref_pos_1=ref_pos,
                qry_pos_1=qry_pos,
                ref_base=r_ch,
                alt_base=q_ch,
                reference_seq=reference_seq,
                coding_offset_0=coding_offset_0,
                aln_index=idx,
            )
            mutations.append(mut)
            mut_counter += 1
            idx += 1
            continue

        # Deletion (present in ref, '-' in query)
        if r_ch != "-" and q_ch == "-":
            start_ref = ref_pos + 1
            start_qry = qry_pos + 1
            start_aln = idx
            deleted_bases: List[str] = []
            while idx < aln_len and a_ref[idx] != "-" and a_qry[idx] == "-":
                deleted_bases.append(a_ref[idx])
                ref_pos += 1
                idx += 1
            del_str = "".join(deleted_bases)
            is_frameshift = len(del_str) % 3 != 0
            effect = "Frameshift Deletion" if is_frameshift else "In-frame Deletion"
            severity = "Critical" if is_frameshift else "High"
            aa_pos = ((start_ref - 1 - coding_offset_0) // 3) + 1 if start_ref - 1 >= coding_offset_0 else None
            mutations.append({
                "id": f"VAR_{mut_counter:02d}",
                "type": "Deletion",
                "ref_pos": start_ref,
                "end_ref_pos": start_ref + len(del_str) - 1,
                "qry_pos": start_qry,
                "aln_index": start_aln,
                "ref": del_str,
                "alt": "-",
                "hgvs_dna": f"c.{start_ref}_{start_ref + len(del_str) - 1}del{del_str}" if len(del_str) > 1 else f"c.{start_ref}del{del_str}",
                "codon_change": "Reading frame shifted" if is_frameshift else "Codon(s) deleted",
                "aa_change": f"p.pos{aa_pos}fs" if (is_frameshift and aa_pos) else (f"p.pos{aa_pos}del" if aa_pos else "Non-coding"),
                "consequence": effect,
                "severity": severity,
                "cpg_context": False,
                "rationale": (
                    f"Deletion of {len(del_str)} bp ({del_str}) alters reading-frame phase (not divisible by 3), scrambling all downstream codons."
                    if is_frameshift
                    else f"In-frame deletion of {len(del_str)} bp ({del_str}) removes {len(del_str)//3} amino acid(s)."
                ),
            })
            mut_counter += 1
            continue

        # Insertion ('-' in ref, present in query)
        if r_ch == "-" and q_ch != "-":
            start_ref = ref_pos
            start_qry = qry_pos + 1
            start_aln = idx
            inserted_bases: List[str] = []
            while idx < aln_len and a_ref[idx] == "-" and a_qry[idx] != "-":
                inserted_bases.append(a_qry[idx])
                qry_pos += 1
                idx += 1
            ins_str = "".join(inserted_bases)
            is_frameshift = len(ins_str) % 3 != 0
            effect = "Frameshift Insertion" if is_frameshift else "In-frame Insertion"
            severity = "Critical" if is_frameshift else "High"
            aa_pos = ((max(start_ref, 1) - 1 - coding_offset_0) // 3) + 1
            mutations.append({
                "id": f"VAR_{mut_counter:02d}",
                "type": "Insertion",
                "ref_pos": max(1, start_ref),
                "end_ref_pos": max(1, start_ref),
                "qry_pos": start_qry,
                "aln_index": start_aln,
                "ref": "-",
                "alt": ins_str,
                "hgvs_dna": f"c.{start_ref}_{start_ref + 1}ins{ins_str}",
                "codon_change": "Reading frame shifted" if is_frameshift else "Codon(s) inserted",
                "aa_change": f"p.pos{aa_pos}fs" if is_frameshift else f"p.pos{aa_pos}ins",
                "consequence": effect,
                "severity": severity,
                "cpg_context": False,
                "rationale": (
                    f"Insertion of {len(ins_str)} bp ({ins_str}) shifts the triplet reading frame downstream."
                    if is_frameshift
                    else f"In-frame insertion of {len(ins_str)} bp ({ins_str}) adds {len(ins_str)//3} amino acid(s)."
                ),
            })
            mut_counter += 1

    # Build chunked alignment preview (60 bp per block) for UI visualization
    blocks = []
    block_size = 60
    r_count = 0
    q_count = 0
    for start in range(0, aln_len, block_size):
        r_slice = a_ref[start:start + block_size]
        q_slice = a_qry[start:start + block_size]
        m_slice = "".join(match_line[start:start + block_size])
        r_start = r_count + 1
        q_start = q_count + 1
        r_count += sum(1 for c in r_slice if c != "-")
        q_count += sum(1 for c in q_slice if c != "-")
        blocks.append({
            "aln_start": start + 1,
            "ref_start": r_start,
            "ref_end": r_count,
            "qry_start": q_start,
            "qry_end": q_count,
            "ref_seq": r_slice,
            "match_line": m_slice,
            "qry_seq": q_slice,
        })

    return {
        "alignment_length": aln_len,
        "matches": matches,
        "mismatches": mismatches,
        "gaps": gaps,
        "identity_pct": identity_pct,
        "total_mutations": len(mutations),
        "mutations": mutations,
        "alignment_blocks": blocks,
    }


def _annotate_snp(
    mut_id: str,
    ref_pos_1: int,
    qry_pos_1: int,
    ref_base: str,
    alt_base: str,
    reference_seq: str,
    coding_offset_0: int,
    aln_index: int,
) -> Dict[str, object]:
    """Annotate a single-nucleotide polymorphism with codon & amino-acid effect."""
    idx0 = ref_pos_1 - 1
    cpg_context = False
    if idx0 + 1 < len(reference_seq) and reference_seq[idx0:idx0 + 2] == "CG":
        cpg_context = True
    elif idx0 - 1 >= 0 and reference_seq[idx0 - 1:idx0 + 1] == "CG":
        cpg_context = True

    rel_idx = idx0 - coding_offset_0
    if rel_idx < 0:
        return {
            "id": mut_id,
            "type": "SNP",
            "ref_pos": ref_pos_1,
            "end_ref_pos": ref_pos_1,
            "qry_pos": qry_pos_1,
            "aln_index": aln_index,
            "ref": ref_base,
            "alt": alt_base,
            "hgvs_dna": f"n.{ref_pos_1}{ref_base}>{alt_base}",
            "codon_change": "5'-UTR / upstream",
            "aa_change": "Non-coding",
            "consequence": "5'-Upstream Variant",
            "severity": "Low",
            "cpg_context": cpg_context,
            "rationale": "Located upstream of the primary coding offset.",
        }

    codon_pos = rel_idx % 3
    codon_start = idx0 - codon_pos
    aa_pos = (rel_idx // 3) + 1

    if codon_start + 3 <= len(reference_seq):
        ref_codon = reference_seq[codon_start:codon_start + 3]
        alt_codon_list = list(ref_codon)
        alt_codon_list[codon_pos] = alt_base
        alt_codon = "".join(alt_codon_list)
        ref_aa = CODON_TABLE.get(ref_codon, "X")
        alt_aa = CODON_TABLE.get(alt_codon, "X")
        consequence, severity, rationale = _classify_aa_change(ref_aa, alt_aa)
        aa_change = f"p.{ref_aa}{aa_pos}{alt_aa}" if ref_aa != alt_aa else f"p.{ref_aa}{aa_pos}="
        codon_change = f"{ref_codon} -> {alt_codon} (pos {codon_pos + 1})"
    else:
        consequence = "3'-Terminal Variant"
        severity = "Low"
        rationale = "Occurs inside an incomplete trailing codon."
        aa_change = "Incomplete codon"
        codon_change = "Trailing"

    return {
        "id": mut_id,
        "type": "SNP",
        "ref_pos": ref_pos_1,
        "end_ref_pos": ref_pos_1,
        "qry_pos": qry_pos_1,
        "aln_index": aln_index,
        "ref": ref_base,
        "alt": alt_base,
        "hgvs_dna": f"c.{ref_pos_1}{ref_base}>{alt_base}",
        "codon_change": codon_change,
        "aa_change": aa_change,
        "consequence": consequence,
        "severity": severity,
        "cpg_context": cpg_context,
        "rationale": rationale + (" Occurs at a hypermutable CpG dinucleotide." if cpg_context else ""),
    }
