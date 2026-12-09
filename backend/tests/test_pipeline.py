"""Unit and integration tests for GeneX AI bioinformatics pipeline."""

from __future__ import annotations

import json
import sys
import threading
import unittest
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.alignment import compare_sequences  # noqa: E402
from app.assistant import answer_question  # noqa: E402
from app.bioinformatics import (  # noqa: E402
    compute_composition,
    detect_six_frame_orfs,
    parse_fasta,
    reverse_complement,
    translate_dna,
)
from app.pipeline import run_analysis
from app.sequence_tools import run_sequence_tools  # noqa: E402
from app.samples import get_sample  # noqa: E402
from server import GeneXHandler  # noqa: E402


class TestGeneXPipeline(unittest.TestCase):
    def test_fasta_parse_and_reverse_complement(self) -> None:
        records = parse_fasta(">seq1\natgc\nGGAA\nTTCC\n")
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0]["header"], "seq1")
        self.assertEqual(records[0]["sequence"], "ATGCGGAATTCC")
        self.assertEqual(reverse_complement("ATGCGGAATTCC"), "GGAATTCCGCAT")

    def test_composition_and_gc(self) -> None:
        seq = "GCGCATATGCGC" * 3  # 36 bp, 24 GC -> 66.67%
        comp = compute_composition(seq)
        self.assertEqual(comp["length_bp"], 36)
        self.assertAlmostEqual(comp["gc_content_pct"], 66.67, places=2)
        self.assertGreater(comp["estimated_tm_c"], 60.0)

    def test_six_frame_orf_detection_forward_and_reverse(self) -> None:
        # Forward frame +2 has ATG + 10 codons + TAA; reverse strand also has an ORF
        fwd_orf = "A" + "ATGGCTGCTAAAGGTCCAGTTGTTTCTTAA"  # 31 nt -> frame +2
        res = detect_six_frame_orfs(fwd_orf + "CCCCCCCCCC", min_nt=24)
        self.assertGreaterEqual(res["total_orfs_detected"], 1)
        frames = {f["frame"] for f in res["frames"]}
        self.assertEqual(frames, {"+1", "+2", "+3", "-1", "-2", "-3"})
        top = res["top_orf"]
        self.assertIsNotNone(top)
        self.assertEqual(top["frame"], "+2")
        self.assertTrue(top["complete"])
        self.assertEqual(translate_dna("ATGGCTAAATAA"), "MAK*")

    def test_tp53_hotspot_pipeline_and_xai(self) -> None:
        sample = get_sample("tp53_hotspot")
        analysis = run_analysis(
            sample_fasta=sample["sample_fasta"],
            reference_fasta=sample["reference_fasta"],
            live_lookup=False,
        )
        self.assertEqual(analysis["evidence"]["detected_gene"], "TP53")
        self.assertEqual(analysis["comparison"]["total_mutations"], 2)
        muts = analysis["comparison"]["mutations"]
        self.assertTrue(any(m["cpg_context"] for m in muts))
        self.assertGreater(analysis["xai_report"]["variant_impact"]["overall_risk_score"], 0.6)

        reply = answer_question("Why were these mutations flagged and what is the GC content?", analysis)
        self.assertIn("GC", reply["answer"])
        self.assertIn("NM_000546.6", " ".join(reply["citations"]))
        self.assertIn("ENSG00000141510", " ".join(reply["citations"]))

    def test_brca1_frameshift_detection(self) -> None:
        sample = get_sample("brca1_frameshift")
        analysis = run_analysis(
            sample_fasta=sample["sample_fasta"],
            reference_fasta=sample["reference_fasta"],
            live_lookup=False,
        )
        muts = analysis["comparison"]["mutations"]
        self.assertEqual(len(muts), 1)
        self.assertEqual(muts[0]["type"], "Deletion")
        self.assertEqual(muts[0]["consequence"], "Frameshift Deletion")
        self.assertEqual(muts[0]["severity"], "Critical")

    def test_http_api_endpoints(self) -> None:
        server = ThreadingHTTPServer(("127.0.0.1", 0), GeneXHandler)
        port = server.server_address[1]
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health") as resp:
                health = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(health["status"], "ok")

            with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/samples") as resp:
                samples_data = json.loads(resp.read().decode("utf-8"))
            self.assertGreaterEqual(len(samples_data["samples"]), 4)
            hbb = next(s for s in samples_data["samples"] if s["id"] == "hbb_sickle")

            analyze_req = urllib.request.Request(
                f"http://127.0.0.1:{port}/api/analyze",
                data=json.dumps({
                    "sample_fasta": hbb["sample_fasta"],
                    "reference_fasta": hbb["reference_fasta"],
                    "live_lookup": False,
                }).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(analyze_req) as resp:
                analysis = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(analysis["evidence"]["detected_gene"], "HBB")
            self.assertEqual(analysis["comparison"]["total_mutations"], 1)

            assist_req = urllib.request.Request(
                f"http://127.0.0.1:{port}/api/assistant",
                data=json.dumps({
                    "question": "Explain the HBB mutation and top ORF.",
                    "analysis": analysis,
                }).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(assist_req) as resp:
                reply = json.loads(resp.read().decode("utf-8"))
            self.assertIn("ORF", reply["answer"])
            self.assertGreaterEqual(len(reply["citations"]), 1)
        finally:
            server.shutdown()
            server.server_close()

    def test_sequence_toolkit_motif_and_restriction_sites(self):
        result = run_sequence_tools(">demo\nATGGAATTCATGCCCGGGTTTAAACCC", "ATG")
        self.assertEqual(result["custom_motif"]["positions_1based"], [1, 10])
        enzymes = {item["enzyme"]: item for item in result["restriction_sites"]}
        self.assertEqual(enzymes["EcoRI"]["positions_1based"], [4])
        self.assertEqual(len(result["translations"]), 6)
        self.assertTrue(result["reverse_complement"])


if __name__ == "__main__":
    unittest.main()
