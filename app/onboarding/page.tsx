"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { XPToast } from "@/components/gamification/XPToast";
import confetti from "canvas-confetti";

const STEPS = ["Personal Info", "Financial Goals", "Risk Assessment", "Existing Holdings", "Bank Link"];

const RISK_QUESTIONS = [
  { q: "If your investment fell 20% in a month, what would you do?", opts: ["Sell everything immediately", "Sell some to reduce risk", "Do nothing and wait", "Buy more at lower prices"] },
  { q: "What is your investment horizon?", opts: ["Less than 1 year", "1–3 years", "3–7 years", "More than 7 years"] },
  { q: "What is your primary investment goal?", opts: ["Capital preservation", "Regular income", "Balanced growth", "Maximum growth"] },
  { q: "How would you describe your investment knowledge?", opts: ["Beginner — just started", "Basic — know the fundamentals", "Intermediate — follow markets", "Expert — active investor"] },
  { q: "What % of your monthly savings do you invest?", opts: ["Less than 10%", "10–25%", "25–50%", "More than 50%"] },
  { q: "Have you ever invested in stocks directly?", opts: ["Never", "Tried once", "Occasionally", "Regularly"] },
  { q: "Which best describes your financial situation?", opts: ["Living paycheck to paycheck", "Some savings, no investments", "Savings + some investments", "Strong portfolio, multiple income sources"] },
  { q: "How do you react to market news about a crash?", opts: ["Panic and exit", "Worry but stay put", "See it as normal", "Excited — buying opportunity!"] },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(8).fill(-1));
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [showXP, setShowXP] = useState<{ xp: number; msg: string } | null>(null);
  const [startTime] = useState(Date.now());
  const router = useRouter();

  const score = answers.reduce((s, a) => s + (a >= 0 ? a : 0), 0);
  const riskProfile = score <= 8 ? "Conservative" : score <= 16 ? "Moderate" : "Aggressive";

  const progress = ((step + 1) / STEPS.length) * 100;

  const handleNext = () => {
    setShowXP({ xp: 20, msg: `Step ${step + 1} completed! 🎯` });
    setStep(s => s + 1);
  };

  const handleFinish = () => {
    const timeTaken = (Date.now() - startTime) / 1000 / 60; // in minutes
    let bonusXp = 100;
    let bonusMsg = "Onboarding completed! 🚀";

    if (timeTaken <= 10) {
      bonusXp += 20;
      bonusMsg = "Super fast onboarding! 🚀 Lightning bonus added.";
    }

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#00C9A7", "#1D4ED8", "#F5A623"]
    });

    setShowXP({ xp: bonusXp, msg: bonusMsg });
    
    setTimeout(() => {
      router.push("/dashboard");
    }, 2500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--ink-05)", display: "flex", flexDirection: "column", alignItems: "center", padding: "48px 20px", fontFamily: "var(--font-body)" }}>
      {showXP && <XPToast xp={showXP.xp} message={showXP.msg} onComplete={() => setShowXP(null)} />}
      
      {/* Logo */}
      <div style={{ marginBottom: 40 }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, background: "var(--teal)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 18, color: "var(--ink)", boxShadow: "0 4px 12px rgba(0,201,167,0.35)" }}>W</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)" }}>WealthWise AI</div>
            <div style={{ fontSize: 10, fontWeight: 600, color: "var(--teal-dark)", letterSpacing: "0.05em" }}>HACKFUSION 2K26</div>
          </div>
        </a>
      </div>

      {/* Progress */}
      <div style={{ width: "100%", maxWidth: 640, marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ fontSize: 12, fontWeight: i === step ? 700 : 400, color: i === step ? "var(--teal-dark)" : i < step ? "var(--ink-40)" : "var(--ink-20)" }}>
              {i + 1}. {s}
            </div>
          ))}
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%`, transition: "width 0.4s ease" }} />
        </div>
      </div>

      {/* Card */}
      <div className="card animate-fade-in" style={{ width: "100%", maxWidth: 640, boxShadow: "var(--shadow-xl)" }}>
        {/* Step 0 — Personal Info */}
        {step === 0 && (
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: 8, letterSpacing: "-0.01em" }}>Tell us about yourself</h2>
            <p style={{ color: "var(--ink-40)", marginBottom: 32, fontSize: 14 }}>This helps us personalise your investment plan.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["Full name", "text", "Priya Kumar"], ["Age", "number", "28"], ["City", "text", "Hyderabad"], ["Occupation", "text", "Software Engineer"]].map(([label, type, ph]) => (
                <div className="form-group" key={label as string}>
                  <label className="form-label">{label as string}</label>
                  <input className="form-input" type={type as string} placeholder={ph as string} />
                </div>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              <label className="form-label">Monthly Income (approx.)</label>
              <select className="form-select" style={{ width: "100%", marginTop: 6, height: 44, borderRadius: "12px", border: "1.5px solid var(--ink-10)", fontSize: 14, padding: "0 12px" }}>
                <option>₹25,000 – ₹50,000</option>
                <option>₹50,000 – ₹1,00,000</option>
                <option selected>₹1,00,000 – ₹2,00,000</option>
                <option>₹2,00,000+</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 1 — Goals */}
        {step === 1 && (
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: 8 }}>What are your financial goals?</h2>
            <p style={{ color: "var(--ink-40)", marginBottom: 24, fontSize: 14 }}>Select all that apply. Earn XP for each goal set! 🎯</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
              {[
                { label: "🏠 Home Purchase", id: "home" },
                { label: "🎓 Child Education", id: "education" },
                { label: "🌴 Retirement", id: "retirement" },
                { label: "🆘 Emergency Fund", id: "emergency" },
                { label: "💰 Wealth Creation", id: "wealth" },
                { label: "✈️ Travel / Experience", id: "travel" },
              ].map(g => {
                const selected = selectedGoals.includes(g.id);
                return (
                  <button key={g.id} onClick={() => setSelectedGoals(s => selected ? s.filter(x => x !== g.id) : [...s, g.id])} style={{
                    padding: "14px 16px", borderRadius: "16px", textAlign: "left",
                    border: `1.5px solid ${selected ? "var(--teal)" : "var(--ink-10)"}`,
                    background: selected ? "var(--teal-light)" : "var(--surface)",
                    color: selected ? "var(--teal-dark)" : "var(--ink-60)", fontSize: 14, fontWeight: 600, cursor: "pointer",
                    transition: "all 0.2s"
                  }}>{g.label}</button>
                );
              })}
            </div>
            {selectedGoals.length > 0 && (
              <div style={{ background: "var(--surface-2)", borderRadius: "16px", padding: "20px", border: "1px dashed var(--teal)" }}>
                <div style={{ marginBottom: 12, fontWeight: 700, fontSize: 14, color: "var(--teal-dark)" }}>Set your target</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Amount (₹)</label>
                    <input className="form-input" type="number" placeholder="2000000" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Target Year</label>
                    <input className="form-input" type="number" placeholder="2030" />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2 — Risk Quiz */}
        {step === 2 && (
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: 8 }}>Risk Assessment Quiz</h2>
            <p style={{ color: "var(--ink-40)", marginBottom: 28, fontSize: 14 }}>Complete this to unlock your Risk Ready badge! 🧠</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {RISK_QUESTIONS.slice(0, 3).map((rq, qi) => (
                <div key={qi}>
                  <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>
                    <span style={{ color: "var(--teal-dark)", fontSize: 12, marginRight: 8, background: "var(--teal-light)", padding: "2px 8px", borderRadius: 6 }}>Q{qi + 1}</span> {rq.q}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {rq.opts.map((opt, oi) => (
                      <button key={oi} onClick={() => setAnswers(a => { const n = [...a]; n[qi] = oi; return n; })} style={{
                        padding: "12px 16px", borderRadius: "12px", textAlign: "left",
                        border: `1.5px solid ${answers[qi] === oi ? "var(--teal)" : "var(--ink-10)"}`,
                        background: answers[qi] === oi ? "var(--teal-light)" : "var(--surface)",
                        color: answers[qi] === oi ? "var(--teal-dark)" : "var(--ink-60)",
                        fontSize: 14, cursor: "pointer", fontWeight: answers[qi] === oi ? 600 : 400
                      }}>{opt}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3 — Holdings */}
        {step === 3 && (
          <div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: 8 }}>Existing Investments</h2>
            <p style={{ color: "var(--ink-40)", marginBottom: 24, fontSize: 14 }}>Adding holdings gains you the &quot;Triple Vision&quot; merit. 💰</p>
            {[
              { type: "Mutual Funds / SIP", color: "#3B82F6", ph: "e.g. Mirae Asset Large Cap, ₹3.2L" },
              { type: "Stocks (NSE/BSE)", color: "#00C9A7", ph: "e.g. Reliance Industries, 50 shares" },
              { type: "Fixed Deposits", color: "#F5A623", ph: "e.g. SBI FD, ₹5L, 7.2%" },
            ].map(h => (
              <div key={h.type} style={{ marginBottom: 20 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "var(--ink-60)", marginBottom: 8 }}>
                   <div style={{ width: 8, height: 8, borderRadius: "50%", background: h.color }} /> {h.type}
                </label>
                <input className="form-input" type="text" placeholder={h.ph} />
              </div>
            ))}
          </div>
        )}

        {/* Step 4 — Bank Link */}
        {step === 4 && (
          <div style={{ textAlign: "center" }}>
            <motion.div 
               animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }}
               transition={{ duration: 2, repeat: Infinity }}
               style={{ width: 80, height: 80, borderRadius: "24px", background: "var(--teal-light)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 36 }}>🏦</motion.div>
            <h2 style={{ fontSize: "22px", fontWeight: 700, marginBottom: 8 }}>Connect your bank (Optional)</h2>
            <p style={{ color: "var(--ink-40)", marginBottom: 32, fontSize: 14, maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
              Integrate with RBI-approved Account Aggregators (Finvu/OneMoney) to auto-fetch your data. This grants a massive 50 XP bonus!
            </p>
            <button style={{
              display: "block", width: "100%", padding: "16px 24px", borderRadius: "16px",
              border: "none", background: "var(--teal)", color: "var(--ink)",
              fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 12,
              boxShadow: "0 8px 24px rgba(0,201,167,0.3)"
            }}>Link via Account Aggregator</button>
            <button onClick={handleFinish} style={{
              marginTop: 16, background: "none", border: "none", color: "var(--ink-40)", fontSize: 13, cursor: "pointer",
              fontWeight: 600, textDecoration: "underline"
            }}>Skip and enter manually</button>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 40, paddingTop: 24, borderTop: "1.5px solid var(--ink-05)" }}>
          <button
            className="btn btn-secondary"
            disabled={step === 0}
            onClick={() => setStep(s => s - 1)}
            style={{ borderRadius: 12 }}
          >← Back</button>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-20)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Progress</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{step + 1} / {STEPS.length}</div>
          </div>
          {step < STEPS.length - 1 ? (
            <button className="btn btn-primary" style={{ borderRadius: 12 }} onClick={handleNext}>Next Step →</button>
          ) : (
            <button className="btn btn-primary" style={{ borderRadius: 12, background: "var(--ink)", color: "#fff", border: "none" }} onClick={handleFinish}>
              Finish & Celebrate 🎉
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
