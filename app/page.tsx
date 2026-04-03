import Link from "next/link";

export default function LandingPage() {
  return (
    <>
      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 5vw",
        background: "rgba(255,255,255,0.85)", backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--ink-10)", zIndex: 100,
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{
            width: 34, height: 34, background: "var(--teal)", borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)",
            boxShadow: "0 4px 12px rgba(0,201,167,0.35)",
          }}>W</div>
          <span style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)" }}>
            Wealth<span style={{ color: "var(--teal)" }}>Wise</span> AI
          </span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <a href="#features" style={{ padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500, color: "var(--ink-60)", textDecoration: "none" }}>Features</a>
          <a href="#assets"   style={{ padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500, color: "var(--ink-60)", textDecoration: "none" }}>Asset Classes</a>
          <Link href="/auth/login" style={{ padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500, color: "var(--ink-60)", textDecoration: "none" }}>Sign In</Link>
          <Link href="/auth/signup" style={{
            padding: "8px 20px", borderRadius: 10, background: "var(--teal)", color: "var(--ink)",
            fontSize: 13, fontWeight: 600, textDecoration: "none",
            boxShadow: "0 2px 12px rgba(0,201,167,0.3)",
          }}>Get Started Free</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        padding: "100px 5vw 80px", position: "relative", overflow: "hidden",
        background: "var(--surface)",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(var(--ink-10) 1px, transparent 1px), linear-gradient(90deg, var(--ink-10) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
          opacity: 0.5,
        }} />
        <div style={{
          position: "absolute", width: 600, height: 600,
          background: "radial-gradient(circle, rgba(0,201,167,0.12) 0%, transparent 70%)",
          top: "10%", right: -100, pointerEvents: "none",
        }} />
        <div style={{ maxWidth: 820, textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 14px", borderRadius: 999,
            background: "var(--teal-light)", color: "var(--teal-dark)",
            fontSize: 12, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
            marginBottom: 28,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", display: "inline-block" }} />
            AI-Powered · India-First · 5 Asset Classes
          </div>
          <h1 style={{
            fontFamily: "var(--font-display)", fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
            fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.01em",
            color: "var(--ink)", marginBottom: 20,
          }}>
            Your money, working<br />
            <span style={{ color: "var(--teal)", fontStyle: "italic" }}>smarter every day</span>
          </h1>
          <p style={{
            fontSize: "clamp(1rem, 2vw, 1.2rem)", color: "var(--ink-40)", lineHeight: 1.7,
            maxWidth: 560, margin: "0 auto 40px",
          }}>
            WealthWise AI gives every Indian investor — beginner or expert — a personalised portfolio advisor powered by AI.
            Mutual funds, stocks, gold, FDs, and crypto. All in one place.
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Link href="/onboarding" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "14px 32px", borderRadius: 14, background: "var(--teal)", color: "var(--ink)",
              fontSize: 15, fontWeight: 600, textDecoration: "none",
              boxShadow: "0 4px 24px rgba(0,201,167,0.35)",
            }}>
              Start for free
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
            </Link>
            <Link href="/dashboard" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              padding: "14px 28px", borderRadius: 14, background: "transparent", color: "var(--ink-60)",
              fontSize: 15, fontWeight: 500, textDecoration: "none", border: "1.5px solid var(--ink-10)",
            }}>
              View demo dashboard
            </Link>
          </div>
          <p style={{ marginTop: 20, fontSize: 12, color: "var(--ink-20)" }}>
            No credit card required · No SEBI registration needed to explore
          </p>
        </div>
      </section>

      {/* TRUST BAR */}
      <div style={{
        padding: "20px 5vw", borderTop: "1px solid var(--ink-10)", borderBottom: "1px solid var(--ink-10)",
        background: "var(--ink-05)", display: "flex", alignItems: "center", justifyContent: "center",
        gap: 48, flexWrap: "wrap",
      }}>
        <span style={{ fontSize: 11, color: "var(--ink-20)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>Data from</span>
        {["NSE / BSE", "AMFI", "CoinGecko", "Gold API", "Account Aggregator"].map(t => (
          <span key={t} style={{ fontSize: 14, fontWeight: 600, color: "var(--ink-20)" }}>{t}</span>
        ))}
      </div>

      {/* STATS */}
      <div style={{ display: "flex", justifyContent: "center", padding: "60px 5vw", background: "var(--surface)" }}>
        {[
          { num: "5+", desc: "Asset classes in one platform" },
          { num: "AI∞", desc: "Personalised recommendations" },
          { num: "₹0", desc: "Cost to get started" },
          { num: "24/7", desc: "AI advisor always available" },
        ].map((s, i) => (
          <div key={i} style={{
            flex: 1, maxWidth: 220, textAlign: "center", padding: "0 24px",
            borderRight: i < 3 ? "1px solid var(--ink-10)" : "none",
          }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "2.8rem", lineHeight: 1, color: "var(--ink)", marginBottom: 8 }}>
              {s.num.replace(/(\d+|\+|∞|₹)/, m => `<span style="color:var(--teal)">${m}</span>`)}​{s.num}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-40)" }}>{s.desc}</div>
          </div>
        ))}
      </div>

      {/* STATS — simpler version */}
      <div style={{ display: "flex", justifyContent: "center", padding: "0 5vw 60px", background: "var(--surface)" }}>
        {[
          { val: "5", suffix: "+", desc: "Asset classes" },
          { val: "AI", suffix: "∞", desc: "Personalised" },
          { val: "₹", suffix: "0", desc: "To start" },
          { val: "24", suffix: "/7", desc: "AI online" },
        ].map((s, i) => (
          <div key={i} style={{
            flex: 1, maxWidth: 200, textAlign: "center", padding: "24px",
            borderRight: i < 3 ? "1px solid var(--ink-10)" : "none",
            background: "var(--ink-05)", borderRadius: i === 0 ? "var(--radius-xl) 0 0 var(--radius-xl)" : i === 3 ? "0 var(--radius-xl) var(--radius-xl) 0" : 0,
          }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", lineHeight: 1, marginBottom: 8 }}>
              {s.val}<span style={{ color: "var(--teal)" }}>{s.suffix}</span>
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-40)" }}>{s.desc}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section id="features" style={{ padding: "80px 5vw", background: "var(--ink-05)" }}>
        <div style={{ textAlign: "center", marginBottom: 12, fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--teal-dark)" }}>What we do</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 400, textAlign: "center", color: "var(--ink)", marginBottom: 16, lineHeight: 1.2 }}>
          Everything you need to<br />invest with confidence
        </h2>
        <p style={{ textAlign: "center", fontSize: 15, color: "var(--ink-40)", maxWidth: 480, margin: "0 auto 56px", lineHeight: 1.7 }}>
          From your first SIP to a diversified multi-asset portfolio — WealthWise AI grows with you.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 1100, margin: "0 auto" }}>
          {[
            { icon: "🤖", bg: "var(--teal-light)", title: "AI Portfolio Advisor", desc: "Get a personalised asset allocation based on your age, income, goals, and risk tolerance. Updated every month automatically." },
            { icon: "💬", bg: "var(--sky-light)", title: "Chat with Your Money", desc: 'Ask anything — "How is my SIP doing?", "Should I rebalance?", "How do I save tax before March?" — and get instant answers.' },
            { icon: "📊", bg: "var(--violet-light)", title: "Live Portfolio Dashboard", desc: "See your real-time P&L, asset allocation, and goal progress in one beautiful view. Live NSE/BSE and crypto prices." },
            { icon: "🎯", bg: "var(--gold-light)", title: "Goal-Based Planning", desc: "Set goals — retirement, home, education. AI calculates exactly how much SIP you need monthly and tracks your progress." },
            { icon: "🔔", bg: "var(--coral-light)", title: "Smart Rebalancing Alerts", desc: "Get notified the moment your portfolio drifts from target. Receive specific buy/sell instructions to restore balance." },
            { icon: "🇮🇳", bg: "var(--teal-light)", title: "India-First Tax Planner", desc: "Track your 80C limit, LTCG/STCG exposure, and get tax-loss harvesting suggestions before every financial year-end." },
          ].map((f) => (
            <div key={f.title} className="card card-hover" style={{ padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: f.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 16 }}>{f.icon}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: "var(--ink-40)", lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ASSET CLASSES */}
      <section id="assets" style={{ padding: "80px 5vw", background: "var(--surface)" }}>
        <div style={{ textAlign: "center", marginBottom: 12, fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--teal-dark)" }}>Asset Classes</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 400, textAlign: "center", color: "var(--ink)", marginBottom: 16, lineHeight: 1.2 }}>
          5 asset classes.<br />One unified platform.
        </h2>
        <p style={{ textAlign: "center", fontSize: 15, color: "var(--ink-40)", maxWidth: 480, margin: "0 auto 48px", lineHeight: 1.7 }}>
          WealthWise AI covers every major investment option available to Indian investors.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "Mutual Funds & SIP", color: "#3B82F6" },
            { label: "Stocks (NSE / BSE)", color: "#00C9A7" },
            { label: "Fixed Deposits & Bonds", color: "#F5A623" },
            { label: "Gold & ETFs", color: "#EAB308" },
            { label: "Cryptocurrency", color: "#7C5CBF" },
          ].map(a => (
            <div key={a.label} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "16px 24px", borderRadius: 999, border: "1.5px solid var(--ink-10)",
              background: "var(--surface)", fontSize: 14, fontWeight: 500, color: "var(--ink-60)",
              cursor: "default",
            }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: a.color }} />
              {a.label}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 5vw", background: "var(--ink)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: -200, left: "50%", transform: "translateX(-50%)",
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(0,201,167,0.15) 0%, transparent 65%)",
          pointerEvents: "none",
        }} />
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 400, color: "#fff", marginBottom: 16, position: "relative" }}>
          Start investing smarter today
        </h2>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", marginBottom: 36, position: "relative" }}>
          Free to use. No SEBI registration required to explore. Takes 5 minutes to set up.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap", position: "relative" }}>
          <Link href="/onboarding" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 32px", borderRadius: 14, background: "var(--teal)", color: "var(--ink)",
            fontSize: 15, fontWeight: 600, textDecoration: "none",
            boxShadow: "0 4px 24px rgba(0,201,167,0.35)",
          }}>Create free account</Link>
          <Link href="/dashboard" style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "14px 28px", borderRadius: 14, background: "transparent",
            color: "rgba(255,255,255,0.5)", fontSize: 15, fontWeight: 500, textDecoration: "none",
            border: "1.5px solid rgba(255,255,255,0.12)",
          }}>View live demo</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "var(--ink)", borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "32px 5vw", display: "flex", alignItems: "center", justifyContent: "space-between",
        flexWrap: "wrap", gap: 16,
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <div style={{ width: 28, height: 28, background: "var(--teal)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 15, color: "var(--ink)" }}>W</div>
          <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>WealthWise AI</span>
        </Link>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", lineHeight: 1.6, maxWidth: 560 }}>
          WealthWise AI provides informational content only and is not a SEBI-registered investment advisor.
          Please consult a qualified financial advisor before making investment decisions.
        </p>
        <div style={{ display: "flex", gap: 20 }}>
          {["Privacy", "Terms", "Disclaimer"].map(l => (
            <a key={l} href={`/${l.toLowerCase()}`} style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
      </footer>
    </>
  );
}
