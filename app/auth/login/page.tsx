"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const demoEmail = "priya@wealthwise.ai";
  const demoPassword = "password123";

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate login delay
    setTimeout(() => {
      if (email === demoEmail && password === demoPassword) {
        router.push("/dashboard");
      } else {
        setError("Invalid email or password. Use demo login below.");
        setIsLoading(false);
      }
    }, 800);
  };

  const useDemoLogin = () => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 600);
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-body)" }}>
      {/* LEFT — dark panel */}
      <div style={{
        background: "var(--ink)", display: "flex", flexDirection: "column",
        padding: 48, position: "relative", overflow: "hidden",
      }}>
        {/* Glow */}
        <div style={{
          position: "absolute", width: 500, height: 500,
          background: "radial-gradient(circle, rgba(0,201,167,0.15) 0%, transparent 65%)",
          bottom: -100, right: -100, pointerEvents: "none",
        }} />
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: "auto" }}>
          <div style={{ width: 36, height: 36, background: "var(--teal)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 20, color: "var(--ink)", boxShadow: "0 4px 16px rgba(0,201,167,0.4)" }}>W</div>
          <span style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>Wealth<span style={{ color: "var(--teal)" }}>Wise</span> AI</span>
        </Link>
        <div style={{ marginTop: "auto", marginBottom: "auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "3.2rem", fontWeight: 400, lineHeight: 1.15, color: "#fff", marginBottom: 20 }}>
            Your wealth,<br />working <span style={{ color: "var(--teal)", fontStyle: "italic" }}>smarter</span><br />every day.
          </h1>
          <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
            {[{ val: "5+", desc: "Asset classes" }, { val: "AI∞", desc: "Personalised" }, { val: "₹0", desc: "To start" }].map(s => (
              <div key={s.desc}>
                <div style={{ fontSize: "1.8rem", fontWeight: 600, lineHeight: 1 }}>
                  <span style={{ color: "var(--teal)" }}>{s.val}</span>
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", marginTop: 4 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "auto" }}>
          <div style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 24px" }}>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, fontStyle: "italic" }}>
              "WealthWise AI helped me set up my first SIP in 10 minutes. The AI explained everything in simple terms. I&apos;ve invested ₹40,000 in 3 months!"
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--teal-light)", color: "var(--teal-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600 }}>PS</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>Priya Sharma</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>Software Engineer, Hyderabad</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT — form */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 48, background: "var(--surface)" }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          <div style={{ fontFamily: "var(--font-display)", fontSize: "30px", fontWeight: 400, color: "var(--ink)", marginBottom: 6, letterSpacing: "-0.01em" }}>Welcome back</div>
          <div style={{ fontFamily: "var(--font-body)", fontSize: "14px", fontWeight: 300, color: "var(--ink-40)", marginBottom: 32, lineHeight: 1.5 }}>
            Don&apos;t have an account? <Link href="/auth/signup" style={{ color: "var(--teal-dark)", fontWeight: 500 }}>Sign up free</Link>
          </div>

          <form onSubmit={handleLogin}>
            {error && (
              <div className="alert alert-danger" style={{ marginBottom: 20, padding: 12, borderRadius: 10, fontSize: 13 }}>
                {error}
              </div>
            )}

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--ink-60)", marginBottom: 6 }}>Email address</label>
              <input
                className="form-input"
                type="email" placeholder="you@example.com"
                value={email} onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 500, color: "var(--ink-60)", marginBottom: 6 }}>Password</label>
              <input
                className="form-input"
                type="password" placeholder="••••••••"
                value={password} onChange={e => setPassword(e.target.value)}
                required
              />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--ink-60)", cursor: "pointer" }}>
                <input type="checkbox" defaultChecked style={{ accentColor: "var(--teal)" }} /> Remember me
              </label>
              <Link href="/auth/forgot-password" style={{ fontSize: 13, color: "var(--teal-dark)", fontWeight: 500, textDecoration: "none" }}>Forgot password?</Link>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              style={{
                width: "100%", height: 46, background: "var(--teal)", color: "var(--ink)", 
                border: "none", borderRadius: 12, fontFamily: "var(--font-body)", 
                fontSize: 14, fontWeight: 500, letterSpacing: "0.01em", cursor: "pointer",
                boxShadow: "0 4px 16px rgba(0,201,167,0.3)",
                opacity: isLoading ? 0.7 : 1
              }}
            >
              {isLoading ? "Signing in..." : "Sign in to WealthWise"}
            </button>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
            <div style={{ flex: 1, height: 1, background: "var(--ink-10)" }} />
            <span style={{ fontSize: 12, color: "var(--ink-20)" }}>or try it out</span>
            <div style={{ flex: 1, height: 1, background: "var(--ink-10)" }} />
          </div>

          <button 
            onClick={useDemoLogin}
            style={{
              width: "100%", height: 44, display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              background: "var(--surface-2)", border: "1.5px solid var(--teal-light)", borderRadius: 12,
              fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 600, color: "var(--teal-dark)", cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            🚀 Use Demo Account
          </button>

          <div style={{ textAlign: "center", marginTop: 24, fontSize: 13, color: "var(--ink-40)" }}>
            New to WealthWise? <Link href="/auth/signup" style={{ color: "var(--teal-dark)", fontWeight: 500 }}>Create a free account</Link>
          </div>
          <div style={{ marginTop: 32, padding: "12px 14px", background: "var(--surface-2)", borderRadius: 10, fontSize: 11, color: "var(--ink-20)", lineHeight: 1.6 }}>
            WealthWise AI is not a SEBI-registered investment advisor. Data shown in demo mode is for illustrative purposes only.
          </div>
        </div>
      </div>
    </div>
  );
}
