import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { askAssistant } from "../api/client.js";

const SUGGESTED_QUESTIONS = [
  "Summarize the sequence composition, GC% and melting temperature.",
  "Explain the top six-frame ORF and its coding potential score.",
  "Why were the detected mutations flagged by Explainable AI?",
  "Cite the supporting NCBI, Ensembl, and ClinVar evidence IDs.",
];

export default function ResearchAssistant({ analysis }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      mode: "Grounded Bio-Assistant",
      text: "Hello! I am grounded directly in your active GeneX AI analysis. Ask me about GC content, six-frame ORFs, mutation pathogenicity, XAI feature attributions, or database citations.",
      citations: [],
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    setMessages([
      {
        role: "assistant",
        mode: "Grounded Bio-Assistant",
        text: `Loaded analysis for "${analysis?.header || "sequence"}" (${analysis?.composition?.length_bp || 0} bp, GC=${analysis?.composition?.gc_content_pct || 0}%). Ask any question grounded in these results!`,
        citations: [],
      },
    ]);
  }, [analysis?.header, analysis?.full_length_bp]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (questionText) => {
    const q = (questionText ?? input).trim();
    if (!q || !analysis || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: q }]);
    if (!questionText) setInput("");
    setLoading(true);

    try {
      const res = await askAssistant(q, analysis);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: res.answer,
          mode: res.mode,
          citations: res.citations || [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `Error querying assistant: ${err.message}`,
          mode: "Error",
          citations: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h3 className="panel-title">
            <Bot size={17} color="#22d3ee" />
            AI Research Assistant (Grounded in Sequence Results)
          </h3>
          <div className="muted">
            Every answer cites computed ORFs, mutations, XAI attributions, and biological database accessions
          </div>
        </div>
        <span className="pill cyan">
          <Sparkles size={12} /> Strict Grounding
        </span>
      </div>

      <div className="quick-chips">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button key={q} className="chip-btn" onClick={() => handleSend(q)} disabled={loading}>
            {q}
          </button>
        ))}
      </div>

      <div className="chat-box">
        <div className="chat-messages">
          {messages.map((m, idx) => (
            <div key={idx} className={`chat-msg ${m.role}`}>
              {m.role === "assistant" && m.mode && (
                <div className="muted" style={{ fontSize: "0.7rem", marginBottom: 4 }}>
                  {m.mode}
                </div>
              )}
              <div>{m.text}</div>
              {m.citations?.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                  {m.citations.map((c, ci) => (
                    <span key={ci} className="pill cyan" style={{ padding: "2px 8px", fontSize: "0.69rem" }}>
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {loading && <div className="chat-msg assistant muted">Synthesizing grounded biological explanation...</div>}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          style={{ display: "flex", gap: 8 }}
        >
          <input
            className="text-input"
            placeholder="Ask about GC%, ORFs, mutations, XAI scores, or NCBI/ClinVar evidence..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn-primary"
            style={{ width: "auto", padding: "10px 18px" }}
            disabled={loading || !input.trim()}
          >
            <Send size={15} /> Ask
          </button>
        </form>
      </div>
    </div>
  );
}
