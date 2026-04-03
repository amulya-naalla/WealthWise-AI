"use client";
import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

interface Message {
  role: "user" | "assistant";
  content: string;
  time: string;
}

const SUGGESTIONS = [
  "How can I save tax before March 31?",
  "Should I increase my SIP?",
  "Rebalance my portfolio",
  "Top MFs to add in 2026",
];

const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    content: "Good morning, Priya! 👋 I've reviewed your portfolio.\n\n**Portfolio Snapshot:**\n- Total Value: ₹28,40,000\n- All-Time P&L: +₹2,10,000 (+8.0%)\n- Today's Change: +₹12,340 (+0.44%)\n- Risk Profile: Moderate\n\nYour crypto (Bitcoin) is down 18% and is creating a drag on your overall returns. Want me to deep-dive into whether you should hold, average down, or exit?",
    time: "9:14 AM",
  },
];

function renderContent(text: string) {
  if (!text) return null;
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) =>
      i % 2 === 1
        ? <strong key={i}>{part}</strong>
        : part.split("\n").map((line, j) => (
            <span key={j}>{line}{j < part.split("\n").length - 1 ? <br /> : null}</span>
          ))
    );
}

function ChatContent() {
  const searchParams = useSearchParams();
  const initialMsg = searchParams.get("msg");
  
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState<"Beginner" | "Expert">("Expert");
  const bodyRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const initialProcessed = useRef(false);

  useEffect(() => {
    if (initialMsg && !initialProcessed.current) {
      initialProcessed.current = true;
      sendMessage(initialMsg);
    }
  }, [initialMsg]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, isTyping]);

  const sendMessage = async (text?: string) => {
    const msg = text ?? input.trim();
    if (!msg) return;

    const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setMessages(prev => [...prev, { role: "user", content: msg, time: now }]);
    setInput("");
    if (textareaRef.current) { textareaRef.current.style.height = "auto"; }
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msg,
          mode,
          history: messages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      const replyTime = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
      setMessages(prev => [...prev, { role: "assistant", content: data.reply || "I apologize, I couldn't process that. Please try again.", time: replyTime }]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages(prev => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting right now. Please check your internet connection and try again.", time: now }]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <div style={{ height: "calc(100vh - 64px)", display: "flex", flexDirection: "column", background: "var(--ink-05)", overflow: "hidden" }}>
      {/* Chat Header */}
      <div style={{
        height: 64, background: "var(--surface)", borderBottom: "1px solid var(--ink-10)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 24px", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="/dashboard" style={{ color: "var(--ink-40)", textDecoration: "none", display: "flex", alignItems: "center" }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
          </a>
          <div style={{ width: 36, height: 36, borderRadius: 12, background: "var(--teal)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)", boxShadow: "0 4px 12px rgba(0,201,167,0.3)" }}>W</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>WealthWise AI Advisor</div>
            <div style={{ fontSize: 12, color: "var(--teal-dark)", display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", display: "inline-block" }} />
              Online · Gemini 1.5
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", gap: 2, background: "var(--surface-2)", border: "1px solid var(--ink-10)", borderRadius: 10, padding: 3 }}>
            {(["Beginner", "Expert"] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{ 
                padding: "5px 14px", borderRadius: 7, fontSize: 12, fontWeight: mode === m ? 600 : 500,
                cursor: "pointer", border: "none",
                background: mode === m ? "var(--surface)" : "transparent",
                color: mode === m ? "var(--ink)" : "var(--ink-40)",
                boxShadow: mode === m ? "0 1px 4px rgba(10,15,30,0.08)" : "none",
                transition: "all 0.2s"
              }}>{m}</button>
            ))}
          </div>
          <button style={{ padding: "6px 14px", borderRadius: 8, background: "var(--surface-2)", border: "1px solid var(--ink-10)", fontSize: 12, fontWeight: 500, color: "var(--ink-60)", cursor: "pointer" }}
            onClick={clearChat}>Clear chat</button>
        </div>
      </div>

      {/* Chat Body */}
      <div ref={bodyRef} style={{ flex: 1, overflowY: "auto", padding: 24, display: "flex", flexDirection: "column", gap: 16, scrollBehavior: "smooth" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", gap: 10, maxWidth: 720, animation: "msgIn 0.3s ease both", ...(msg.role === "user" ? { marginLeft: "auto", flexDirection: "row-reverse" } : {}) }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10, flexShrink: 0,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 600, marginTop: 2,
              background: msg.role === "assistant" ? "var(--teal-light)" : "var(--ink-05)",
              color: msg.role === "assistant" ? "var(--teal-dark)" : "var(--ink-60)",
              border: msg.role === "user" ? "1px solid var(--ink-10)" : "none",
            }}>{msg.role === "assistant" ? "W" : "PK"}</div>
            <div style={{ maxWidth: "calc(100% - 42px)" }}>
              <div style={{
                padding: "12px 16px", borderRadius: 16, fontSize: 14, lineHeight: 1.65,
                background: msg.role === "assistant" ? "var(--surface)" : "var(--ink)",
                border: msg.role === "assistant" ? "1px solid var(--ink-10)" : "none",
                color: msg.role === "assistant" ? "var(--ink)" : "#fff",
                borderTopLeftRadius: msg.role === "assistant" ? 4 : 16,
                borderTopRightRadius: msg.role === "user" ? 4 : 16,
                boxShadow: msg.role === "assistant" ? "var(--shadow-sm)" : "none",
              }}>
                {renderContent(msg.content)}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-20)", marginTop: 4, textAlign: msg.role === "user" ? "right" : "left" }}>{msg.time}</div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div style={{ display: "flex", gap: 10, maxWidth: 720 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--teal-light)", color: "var(--teal-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600 }}>W</div>
            <div style={{ padding: "12px 16px", borderRadius: 16, borderTopLeftRadius: 4, background: "var(--surface)", border: "1px solid var(--ink-10)" }}>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                {[0, 0.2, 0.4].map((delay, i) => (
                  <span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--ink-20)", display: "inline-block", animation: `bounce 1.2s ${delay}s infinite` }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", padding: "0 24px 12px" }}>
        {SUGGESTIONS.map(s => (
          <button key={s} onClick={() => sendMessage(s)} style={{
            padding: "8px 16px", borderRadius: 999, background: "var(--surface)",
            border: "1.5px solid var(--ink-10)", fontSize: 13, fontWeight: 500, color: "var(--ink-60)",
            cursor: "pointer", transition: "all 0.2s"
          }}>{s}</button>
        ))}
      </div>

      {/* Input Area */}
      <div style={{ background: "var(--surface)", borderTop: "1px solid var(--ink-10)", padding: "16px 24px", flexShrink: 0 }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: 10,
          background: "var(--surface-2)", border: "1.5px solid var(--ink-10)",
          borderRadius: 16, padding: "10px 10px 10px 16px",
        }}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => { setInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px"; }}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
            placeholder="Ask about your portfolio, market, goals, tax…"
            rows={1}
            style={{ flex: 1, border: "none", background: "transparent", fontFamily: "var(--font-body)", fontSize: 14, color: "var(--ink)", resize: "none", outline: "none", minHeight: 24, maxHeight: 120, lineHeight: 1.5 }}
          />
          <button onClick={() => sendMessage()} disabled={!input.trim()} style={{ 
            width: 36, height: 36, borderRadius: 10, background: "var(--teal)", border: "none",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            color: "var(--ink)", flexShrink: 0, boxShadow: "0 2px 8px rgba(0,201,167,0.3)",
            opacity: input.trim() ? 1 : 0.5,
          }}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-7-7m7-7l7 7"/></svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes msgIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes bounce { 0%,60%,100% { transform:translateY(0); } 30% { transform:translateY(-6px); } }
      `}</style>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div style={{ padding: 24 }}>Loading Chat...</div>}>
      <ChatContent />
    </Suspense>
  );
}
