"""Zero-dependency HTTP API server for GeneX AI."""

from __future__ import annotations

import json
import mimetypes
import os
import sys
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict

# Allow running directly via `python backend/server.py`
BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BACKEND_DIR.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.assistant import answer_question  # noqa: E402
from app.pipeline import run_analysis  # noqa: E402
from app.samples import get_sample, list_samples  # noqa: E402
from app.sequence_tools import run_sequence_tools  # noqa: E402

FRONTEND_DIST = PROJECT_ROOT / "frontend" / "dist"


class GeneXHandler(BaseHTTPRequestHandler):
    """REST API & optional static frontend handler."""

    server_version = "GeneX-AI/1.0"

    def _send_cors_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")

    def _send_json(self, payload: Any, status: int = HTTPStatus.OK) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self._send_cors_headers()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> Dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_OPTIONS(self) -> None:  # noqa: N802
        self.send_response(HTTPStatus.NO_CONTENT)
        self._send_cors_headers()
        self.end_headers()

    def do_GET(self) -> None:  # noqa: N802
        path = self.path.split("?")[0]
        if path == "/api/health":
            self._send_json({
                "status": "ok",
                "service": "GeneX AI Backend",
                "gemini_configured": bool(os.environ.get("GEMINI_API_KEY")),
            })
            return

        if path == "/api/samples":
            self._send_json({"samples": list_samples()})
            return

        if path.startswith("/api/samples/"):
            sample_id = path.split("/api/samples/", 1)[1].strip("/")
            try:
                self._send_json({"sample": get_sample(sample_id)})
            except KeyError as exc:
                self._send_json({"error": str(exc)}, status=HTTPStatus.NOT_FOUND)
            return

        # Serve static frontend dist if built
        if FRONTEND_DIST.exists():
            rel = "index.html" if path == "/" else path.lstrip("/")
            candidate = (FRONTEND_DIST / rel).resolve()
            if str(candidate).startswith(str(FRONTEND_DIST.resolve())) and candidate.is_file():
                mime, _ = mimetypes.guess_type(str(candidate))
                data = candidate.read_bytes()
                self.send_response(HTTPStatus.OK)
                self.send_header("Content-Type", mime or "application/octet-stream")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
                return

        self._send_json({"error": f"Unknown endpoint: {path}"}, status=HTTPStatus.NOT_FOUND)

    def do_POST(self) -> None:  # noqa: N802
        path = self.path.split("?")[0]
        try:
            body = self._read_json_body()
        except (ValueError, UnicodeDecodeError) as exc:
            self._send_json({"error": f"Invalid JSON payload: {exc}"}, status=HTTPStatus.BAD_REQUEST)
            return

        if path == "/api/analyze":
            sample_fasta = body.get("sample_fasta", "")
            reference_fasta = body.get("reference_fasta")
            gene_hint = body.get("gene_hint")
            min_orf_nt = int(body.get("min_orf_nt", 30))
            live_lookup = bool(body.get("live_lookup", True))
            try:
                result = run_analysis(
                    sample_fasta=sample_fasta,
                    reference_fasta=reference_fasta,
                    gene_hint=gene_hint,
                    min_orf_nt=min_orf_nt,
                    live_lookup=live_lookup,
                )
                self._send_json(result)
            except ValueError as exc:
                self._send_json({"error": str(exc)}, status=HTTPStatus.BAD_REQUEST)
            return

        if path == "/api/toolkit":
            sequence_fasta = body.get("sequence_fasta", "")
            custom_motif = body.get("custom_motif", "")
            try:
                self._send_json(run_sequence_tools(sequence_fasta, custom_motif))
            except ValueError as exc:
                self._send_json({"error": str(exc)}, status=HTTPStatus.BAD_REQUEST)
            return

        if path == "/api/assistant":
            question = body.get("question", "")
            analysis = body.get("analysis")
            if not isinstance(analysis, dict):
                self._send_json({"error": "Missing 'analysis' object for grounding."}, status=HTTPStatus.BAD_REQUEST)
                return
            try:
                reply = answer_question(question, analysis)
                self._send_json(reply)
            except ValueError as exc:
                self._send_json({"error": str(exc)}, status=HTTPStatus.BAD_REQUEST)
            return

        self._send_json({"error": f"Unknown POST endpoint: {path}"}, status=HTTPStatus.NOT_FOUND)

    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        # Clean concise server log
        sys.stdout.write(f"[GeneX API] {self.address_string()} - {format % args}\n")


def main() -> None:
    port = int(os.environ.get("PORT", "8000"))
    host = os.environ.get("HOST", "0.0.0.0")
    server = ThreadingHTTPServer((host, port), GeneXHandler)
    print(f"GeneX AI API listening on http://{host}:{port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down GeneX AI API...")
        server.server_close()


if __name__ == "__main__":
    main()
