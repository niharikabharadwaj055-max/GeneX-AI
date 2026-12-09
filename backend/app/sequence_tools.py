"""Additional deterministic sequence utilities for the GeneX AI workspace."""
from __future__ import annotations

import re
from typing import Dict, List

from .bioinformatics import parse_fasta, reverse_complement, translate_dna

RESTRICTION_SITES = {
    "EcoRI": "GAATTC", "BamHI": "GGATCC", "HindIII": "AAGCTT",
    "HaeIII": "GGCC", "NotI": "GCGGCCGC", "PstI": "CTGCAG",
    "SmaI": "CCCGGG", "XhoI": "CTCGAG", "KpnI": "GGTACC",
    "SacI": "GAGCTC", "NcoI": "CCATGG", "MspI": "CCGG",
}
IUPAC_REGEX = {
    "A": "A", "C": "C", "G": "G", "T": "T", "U": "T",
    "R": "[AG]", "Y": "[CT]", "S": "[GC]", "W": "[AT]",
    "K": "[GT]", "M": "[AC]", "B": "[CGT]", "D": "[AGT]",
    "H": "[ACT]", "V": "[ACG]", "N": "[ACGT]",
}


def _scan_motif(sequence: str, motif: str) -> List[int]:
    motif = motif.upper().replace("U", "T").replace(" ", "")
    if not motif or any(base not in IUPAC_REGEX for base in motif):
        raise ValueError("Motif must contain only IUPAC DNA symbols (A,C,G,T,R,Y,S,W,K,M,B,D,H,V,N).")
    pattern = "(?=(" + "".join(IUPAC_REGEX[b] for b in motif) + "))"
    return [m.start() + 1 for m in re.finditer(pattern, sequence)]


def run_sequence_tools(raw_fasta: str, custom_motif: str = "") -> Dict[str, object]:
    records = parse_fasta(raw_fasta)
    if len(records) != 1:
        raise ValueError("Sequence Toolkit currently accepts one FASTA record at a time.")
    record = records[0]
    seq = record["sequence"]
    rc = reverse_complement(seq)
    frames = []
    for frame in range(3):
        frames.append({"frame": f"+{frame + 1}", "protein": translate_dna(seq[frame:])})
        frames.append({"frame": f"-{frame + 1}", "protein": translate_dna(rc[frame:])})
    restriction = []
    for enzyme, motif in RESTRICTION_SITES.items():
        positions = _scan_motif(seq, motif)
        if positions:
            restriction.append({"enzyme": enzyme, "recognition_site": motif, "count": len(positions), "positions_1based": positions})
    custom = None
    if custom_motif.strip():
        motif = custom_motif.strip().upper()
        positions = _scan_motif(seq, motif)
        custom = {"motif": motif, "count": len(positions), "positions_1based": positions}
    return {
        "header": record["header"], "length_bp": len(seq),
        "reverse_complement": rc,
        "translations": frames,
        "restriction_sites": restriction,
        "custom_motif": custom,
        "disclaimer": "In-silico sequence utility output. Verify experimental conditions and reference annotations independently.",
    }
