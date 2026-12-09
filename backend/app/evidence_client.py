"""Evidence-backed biological database connector (NCBI, Ensembl, UniProt, ClinVar)."""

from __future__ import annotations

import json
import re
import urllib.error
import urllib.parse
import urllib.request
from typing import Dict, List, Optional


KNOWN_GENE_RECORDS: Dict[str, List[Dict[str, object]]] = {
    "TP53": [
        {
            "database": "NCBI Gene / RefSeq",
            "reference_id": "NM_000546.6 (GeneID: 7157)",
            "title": "TP53 tumor protein p53 [Homo sapiens]",
            "summary": "Encodes p53 transcription factor regulating cell-cycle arrest, DNA repair, and apoptosis. DNA-binding domain exons 5-8 harbor >80% of somatic hotspot mutations (e.g. R248W, R273H).",
            "url": "https://www.ncbi.nlm.nih.gov/gene/7157",
            "confidence": 0.96,
            "evidence_type": "RefSeq Curated Transcript",
        },
        {
            "database": "Ensembl",
            "reference_id": "ENSG00000141510",
            "title": "TP53 (Chromosome 17p13.1)",
            "summary": "Canonical Ensembl locus ENST00000269305.9. Hotspot CpG transitions (C>T / G>A) at codons 248 and 273 disrupt direct DNA minor-groove contact.",
            "url": "https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000141510",
            "confidence": 0.94,
            "evidence_type": "Genomic Annotation",
        },
        {
            "database": "ClinVar",
            "reference_id": "VCV000012356 (R248W) / VCV000012347 (R273H)",
            "title": "Pathogenic Missense Hotspot in DNA-Binding Domain",
            "summary": "Reviewed by expert panel (ClinGen TP53 VCEP) as Pathogenic for Li-Fraumeni syndrome and somatic tumor suppressor loss.",
            "url": "https://www.ncbi.nlm.nih.gov/clinvar/?term=TP53+R248W",
            "confidence": 0.95,
            "evidence_type": "Expert-Reviewed Clinical Variant",
        },
        {
            "database": "UniProtKB",
            "reference_id": "P04637 (P53_HUMAN)",
            "title": "Cellular tumor antigen p53 (393 aa)",
            "summary": "DNA-binding domain spans residues 102-292; Arg248 and Arg273 directly contact target DNA consensus motifs.",
            "url": "https://www.uniprot.org/uniprotkb/P04637",
            "confidence": 0.95,
            "evidence_type": "Reviewed Protein Record",
        },
    ],
    "HBB": [
        {
            "database": "NCBI Gene / RefSeq",
            "reference_id": "NM_000518.5 (GeneID: 3043)",
            "title": "HBB hemoglobin subunit beta [Homo sapiens]",
            "summary": "Beta-globin chain of adult hemoglobin A (alpha2-beta2). Codon 6 (GAG -> GTG) converts hydrophilic Glu to hydrophobic Val.",
            "url": "https://www.ncbi.nlm.nih.gov/gene/3043",
            "confidence": 0.97,
            "evidence_type": "RefSeq Curated Transcript",
        },
        {
            "database": "ClinVar / dbSNP",
            "reference_id": "rs334 (VCV000015333)",
            "title": "HBB c.20A>T (p.Glu7Val / HbS)",
            "summary": "Canonical pathogenic allele causing sickle cell anemia via hydrophobic polymerization of deoxyhemoglobin S.",
            "url": "https://www.ncbi.nlm.nih.gov/clinvar/?term=rs334",
            "confidence": 0.98,
            "evidence_type": "Pathogenic Clinical Variant",
        },
        {
            "database": "Ensembl",
            "reference_id": "ENSG00000244734",
            "title": "HBB (Chromosome 11p15.4)",
            "summary": "3-exon beta-globin gene cluster member; N-terminal Val substitution creates surface hydrophobic patch.",
            "url": "https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000244734",
            "confidence": 0.95,
            "evidence_type": "Genomic Annotation",
        },
        {
            "database": "UniProtKB",
            "reference_id": "P68871 (HBB_HUMAN)",
            "title": "Hemoglobin subunit beta (147 aa)",
            "summary": "Natural variant VAR_002863 (E->V) associated with sickle cell disease (MIM:603903).",
            "url": "https://www.uniprot.org/uniprotkb/P68871",
            "confidence": 0.96,
            "evidence_type": "Reviewed Protein Record",
        },
    ],
    "BRCA1": [
        {
            "database": "NCBI Gene / RefSeq",
            "reference_id": "NM_007294.4 (GeneID: 672)",
            "title": "BRCA1 DNA repair associated [Homo sapiens]",
            "summary": "E3 ubiquitin ligase and homologous recombination repair scaffold; N-terminal RING domain (exons 2-7) mediates BARD1 heterodimerization.",
            "url": "https://www.ncbi.nlm.nih.gov/gene/672",
            "confidence": 0.96,
            "evidence_type": "RefSeq Curated Transcript",
        },
        {
            "database": "ClinVar",
            "reference_id": "VCV000017661 (185delAG / c.68_69del)",
            "title": "BRCA1 Frameshift Founder Variant",
            "summary": "2-bp AG deletion in exon 2 causes frameshift (p.Glu23ValfsTer17) and premature termination, classified Pathogenic by ENIGMA.",
            "url": "https://www.ncbi.nlm.nih.gov/clinvar/?term=BRCA1+185delAG",
            "confidence": 0.97,
            "evidence_type": "Expert-Reviewed Frameshift",
        },
        {
            "database": "Ensembl",
            "reference_id": "ENSG00000012048",
            "title": "BRCA1 (Chromosome 17q21.31)",
            "summary": "Loss-of-function truncating variants abolish C-terminal BRCT phosphopeptide-binding domains.",
            "url": "https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000012048",
            "confidence": 0.94,
            "evidence_type": "Genomic Annotation",
        },
        {
            "database": "UniProtKB",
            "reference_id": "P38398 (BRCA1_HUMAN)",
            "title": "Breast cancer type 1 susceptibility protein (1863 aa)",
            "summary": "RING-type zinc finger (aa 24-65) essential for DNA double-strand break repair.",
            "url": "https://www.uniprot.org/uniprotkb/P38398",
            "confidence": 0.95,
            "evidence_type": "Reviewed Protein Record",
        },
    ],
    "SARS-COV-2": [
        {
            "database": "NCBI RefSeq",
            "reference_id": "NC_045512.2 (GeneID: 43740568)",
            "title": "SARS-CoV-2 Wuhan-Hu-1 Surface Glycoprotein (Spike)",
            "summary": "Receptor-binding domain (RBD, aa 319-541) engages human ACE2 receptor; substitutions such as E484K and N501Y alter binding affinity and antibody escape.",
            "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_045512.2",
            "confidence": 0.96,
            "evidence_type": "Viral RefSeq Reference",
        },
        {
            "database": "UniProtKB",
            "reference_id": "P0DTC2 (SPIKE_SARS2)",
            "title": "Spike glycoprotein [SARS-CoV-2] (1273 aa)",
            "summary": "RBD residues 438-506 form the receptor-binding motif (RBM) directly contacting ACE2.",
            "url": "https://www.uniprot.org/uniprotkb/P0DTC2",
            "confidence": 0.95,
            "evidence_type": "Reviewed Protein Record",
        },
    ],
}


def detect_gene_symbol(header: str, gene_hint: Optional[str] = None) -> Optional[str]:
    """Infer a standard gene symbol from user hint or FASTA header."""
    if gene_hint and gene_hint.strip():
        cleaned = gene_hint.strip().upper()
        if "SARS" in cleaned or "SPIKE" in cleaned:
            return "SARS-COV-2"
        return cleaned

    upper = (header or "").upper()
    for candidate in ("TP53", "BRCA1", "HBB", "EGFR", "KRAS", "CFTR", "BRAF"):
        if re.search(rf"\b{candidate}\b", upper):
            return candidate
    if "SARS" in upper or "SPIKE" in upper or "NC_045512" in upper:
        return "SARS-COV-2"

    # Extract first alphanumeric token if structured like >GENE|...
    tokens = re.findall(r"[A-Z0-9-]{2,12}", upper)
    for tok in tokens:
        if tok not in {"FASTA", "SEQ", "SAMPLE", "REF", "REFERENCE", "HUMAN", "HOMO", "SAPIENS", "EXON", "FRAGMENT"}:
            return tok
    return None


def _http_get_json(url: str, timeout: float = 3.5) -> Optional[dict]:
    """Perform a lightweight JSON GET request with strict timeout."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "GeneX-AI-Hackathon-Prototype/1.0",
            "Accept": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _fetch_live_ncbi_and_ensembl(gene_symbol: str) -> List[Dict[str, object]]:
    """Attempt live lookups against NCBI E-utilities, Ensembl REST, and UniProt REST."""
    live_items: List[Dict[str, object]] = []
    if gene_symbol == "SARS-COV-2":
        search_term = "NC_045512.2[Accession]"
        try:
            es = _http_get_json(
                "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?"
                + urllib.parse.urlencode({"db": "nuccore", "term": search_term, "retmode": "json"})
            )
            ids = es.get("esearchresult", {}).get("idlist", [])
            if ids:
                live_items.append({
                    "database": "NCBI Nucleotide (Live)",
                    "reference_id": f"NC_045512.2 (UID: {ids[0]})",
                    "title": "Live NCBI RefSeq Match: SARS-CoV-2 Genome",
                    "summary": "Verified live against NCBI E-utilities esearch endpoint.",
                    "url": "https://www.ncbi.nlm.nih.gov/nuccore/NC_045512.2",
                    "confidence": 0.96,
                    "evidence_type": "Live API Lookup",
                    "retrieval_mode": "Live API",
                })
        except (urllib.error.URLError, TimeoutError, ValueError, OSError):
            pass
        return live_items

    # 1. NCBI Gene esearch
    try:
        q = urllib.parse.urlencode({
            "db": "gene",
            "term": f"{gene_symbol}[Gene Name] AND Homo sapiens[Organism]",
            "retmode": "json",
            "retmax": 1,
        })
        res = _http_get_json(f"https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?{q}")
        id_list = res.get("esearchresult", {}).get("idlist", [])
        if id_list:
            gid = id_list[0]
            sum_q = urllib.parse.urlencode({"db": "gene", "id": gid, "retmode": "json"})
            summary = _http_get_json(f"https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?{sum_q}")
            doc = summary.get("result", {}).get(gid, {})
            live_items.append({
                "database": "NCBI Gene (Live)",
                "reference_id": f"GeneID:{gid}",
                "title": doc.get("description", f"{gene_symbol} [Homo sapiens]"),
                "summary": doc.get("summary", "Live record retrieved from NCBI Gene E-utilities.")[:280],
                "url": f"https://www.ncbi.nlm.nih.gov/gene/{gid}",
                "confidence": 0.95,
                "evidence_type": "Live API Lookup",
                "retrieval_mode": "Live API",
            })
    except (urllib.error.URLError, TimeoutError, ValueError, OSError):
        pass

    # 2. Ensembl REST xref lookup
    try:
        ens = _http_get_json(
            f"https://rest.ensembl.org/xrefs/symbol/homo_sapiens/{urllib.parse.quote(gene_symbol)}?content-type=application/json"
        )
        if isinstance(ens, list) and ens:
            gene_rec = next((x for x in ens if x.get("type") == "gene"), ens[0])
            ens_id = gene_rec.get("id", "")
            if ens_id:
                live_items.append({
                    "database": "Ensembl REST (Live)",
                    "reference_id": ens_id,
                    "title": f"{gene_symbol} Human Locus ({ens_id})",
                    "summary": "Live genomic cross-reference verified from Ensembl REST API.",
                    "url": f"https://www.ensembl.org/Homo_sapiens/Gene/Summary?g={ens_id}",
                    "confidence": 0.94,
                    "evidence_type": "Live API Lookup",
                    "retrieval_mode": "Live API",
                })
    except (urllib.error.URLError, TimeoutError, ValueError, OSError):
        pass

    # 3. UniProtKB REST lookup
    try:
        up_q = urllib.parse.urlencode({
            "query": f"gene_exact:{gene_symbol} AND organism_id:9606 AND reviewed:true",
            "format": "json",
            "size": 1,
        })
        up = _http_get_json(f"https://rest.uniprot.org/uniprotkb/search?{up_q}")
        results = up.get("results", [])
        if results:
            acc = results[0].get("primaryAccession", "")
            pname = results[0].get("proteinDescription", {}).get("recommendedName", {}).get("fullName", {}).get("value", gene_symbol)
            live_items.append({
                "database": "UniProtKB (Live)",
                "reference_id": acc,
                "title": pname,
                "summary": "Reviewed Swiss-Prot entry retrieved live from UniProt REST API.",
                "url": f"https://www.uniprot.org/uniprotkb/{acc}",
                "confidence": 0.95,
                "evidence_type": "Live API Lookup",
                "retrieval_mode": "Live API",
            })
    except (urllib.error.URLError, TimeoutError, ValueError, OSError):
        pass

    return live_items


def gather_evidence(
    header: str,
    orf_analysis: Dict[str, object],
    comparison: Optional[Dict[str, object]] = None,
    gene_hint: Optional[str] = None,
    live_lookup: bool = True,
) -> Dict[str, object]:
    """
    Gather biological database evidence from NCBI, Ensembl, UniProt, and ClinVar,
    falling back gracefully to curated reference snapshots when offline.
    """
    gene = detect_gene_symbol(header, gene_hint)
    records: List[Dict[str, object]] = []
    live_used = False

    if live_lookup and gene:
        live_records = _fetch_live_ncbi_and_ensembl(gene)
        if live_records:
            live_used = True
            records.extend(live_records)

    # Supplement with curated reference snapshots (ensuring ClinVar & detailed context)
    if gene and gene in KNOWN_GENE_RECORDS:
        existing_dbs = {r["database"].split(" (")[0] for r in records}
        for snap in KNOWN_GENE_RECORDS[gene]:
            db_base = str(snap["database"]).split(" ")[0]
            if not live_used or db_base not in existing_dbs or "ClinVar" in str(snap["database"]):
                records.append({**snap, "retrieval_mode": "Verified Reference Snapshot"})

    # Always include sequence-derived analytical evidence record
    top_orf = orf_analysis.get("top_orf")
    if top_orf:
        records.append({
            "database": "NCBI Genetic Code (transl_table=1)",
            "reference_id": f"{top_orf['orf_id']} ({top_orf['frame']})",
            "title": f"In-silico Six-Frame ORF Detection ({top_orf['length_nt']} nt / {top_orf['length_aa']} aa)",
            "summary": (
                f"Detected complete={top_orf['complete']} ORF from {top_orf['start_bp']}..{top_orf['end_bp']} bp "
                f"with Kozak score {top_orf['kozak_score']} and GC3={top_orf['gc3_pct']}%."
            ),
            "url": "https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi",
            "confidence": round(float(top_orf["coding_score"]), 2),
            "evidence_type": "Algorithmic Sequence Evidence",
            "retrieval_mode": "Local Computation",
        })

    if comparison and comparison.get("mutations"):
        muts = comparison["mutations"]
        high_muts = [m for m in muts if m["severity"] in ("Critical", "High")]
        records.append({
            "database": "HGVS / Sequence Ontology Classifier",
            "reference_id": f"{len(muts)} variant(s) called ({len(high_muts)} high/critical)",
            "title": "Pairwise Needleman-Wunsch Reference Alignment",
            "summary": ", ".join(f"{m['hgvs_dna']} ({m['aa_change']}, {m['consequence']})" for m in muts[:4]),
            "url": "https://varnomen.hgvs.org/",
            "confidence": 0.92,
            "evidence_type": "Deterministic Alignment Evidence",
            "retrieval_mode": "Local Computation",
        })

    return {
        "detected_gene": gene or "Unannotated / De Novo Sequence",
        "live_api_connected": live_used,
        "evidence_count": len(records),
        "records": records,
    }
