"use client";
import { useState } from "react";
import { formatINR } from "@/lib/formatters";
import { mockGoals } from "@/lib/mockData";
import { Modal } from "@/components/shared/Modal";
import { XPToast } from "@/components/gamification/XPToast";
import confetti from "canvas-confetti";

export default function GoalsPage() {
  const [showAddGoal, setShowAddGoal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<typeof mockGoals[0] | null>(null);
  const [showXP, setShowXP] = useState<{ xp: number; msg: string } | null>(null);

  const handleAskAI = (goalName: string) => {
    // Redirect to chat with pre-filled message
    window.location.href = `/dashboard/chat?msg=${encodeURIComponent(`I want a detailed financial plan for my goal: ${goalName}. Please advise on asset allocation and monthly SIP needed.`)}`;
  };

  const saveNewGoal = () => {
    setShowAddGoal(false);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#00C9A7", "#1D4ED8"]
    });
    setShowXP({ xp: 30, msg: "New goal set! Achievement: Goal Setter 🎯" });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      {showXP && <XPToast xp={showXP.xp} message={showXP.msg} onComplete={() => setShowXP(null)} />}
      
      <div className="page-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 className="page-title">Financial Goals</h1>
          <p className="page-desc">Track your wealth creation journey. Set goals, monitor progress.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddGoal(true)}>+ Add Goal</button>
      </div>

      <div className="grid-auto">
        {mockGoals.map(goal => {
          const statusColor = goal.status === "OnTrack" ? "var(--teal)" : "var(--coral)";
          const pct = Math.min(Math.round((goal.currentCorpus / goal.targetAmount) * 100), 100);
          const remaining = goal.targetAmount - goal.currentCorpus;
          const monthsLeft = Math.ceil(remaining / goal.monthlySIP);

          return (
            <div key={goal.id} className="card card-hover" style={{
              border: pct >= 100 ? "2px solid #F5A623" : "1px solid var(--ink-10)",
              background: pct >= 100 ? "linear-gradient(135deg, rgba(245,166,35,0.05) 0%, var(--surface) 100%)" : "var(--surface)"
            }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "var(--space-4)" }}>
                <div style={{ fontSize: 32 }}>{goal.emoji}</div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                  <span className={`badge ${goal.status === "OnTrack" ? "badge-teal" : "badge-coral"}`}>
                    {goal.status === "OnTrack" ? "On Track" : "At Risk"}
                  </span>
                  {pct >= 100 && <span className="badge" style={{ background: "#F5A623", color: "#fff" }}>COMPLETED 🏆</span>}
                </div>
              </div>
              <div style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginBottom: 4 }}>{goal.name}</div>
              <div style={{ fontSize: "var(--text-sm)", color: "var(--ink-40)", marginBottom: "var(--space-5)" }}>Target: {goal.targetDate}</div>

              {/* Progress */}
              <div style={{ marginBottom: "var(--space-4)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, color: "var(--ink)" }}>{pct}% achieved</span>
                  <span style={{ color: "var(--ink-40)" }}>{formatINR(goal.targetAmount)}</span>
                </div>
                <div className="progress-bar progress-thick" style={{ background: pct >= 100 ? "rgba(245,166,35,0.1)" : "var(--surface-2)" }}>
                  <div className="progress-fill" style={{ 
                    width: `${pct}%`, 
                    background: pct >= 100 ? "#F5A623" : statusColor,
                    boxShadow: pct >= 100 ? "0 0 12px rgba(245,166,35,0.4)" : "none"
                  }} />
                </div>
              </div>

              {/* Stats grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)", marginBottom: "var(--space-4)" }}>
                <div style={{ background: "var(--surface-2)", borderRadius: "var(--radius-lg)", padding: "10px 14px" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 4, textTransform: "uppercase" }}>SAVED SO FAR</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700, color: pct >= 100 ? "#F5A623" : statusColor }}>{formatINR(goal.currentCorpus)}</div>
                </div>
                <div style={{ background: "var(--surface-2)", borderRadius: "var(--radius-lg)", padding: "10px 14px" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 4, textTransform: "uppercase" }}>STILL NEEDED</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700 }}>{formatINR(remaining > 0 ? remaining : 0)}</div>
                </div>
                <div style={{ background: "var(--surface-2)", borderRadius: "var(--radius-lg)", padding: "10px 14px" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 4, textTransform: "uppercase" }}>MONTHLY SIP</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700 }}>{formatINR(goal.monthlySIP)}</div>
                </div>
                <div style={{ background: "var(--surface-2)", borderRadius: "var(--radius-lg)", padding: "10px 14px" }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 4, textTransform: "uppercase" }}>STATUS</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700 }}>{pct >= 100 ? "DONE 🎉" : `~${monthsLeft} mo`}</div>
                </div>
              </div>

              {goal.status === "AtRisk" && pct < 100 && (
                <div className="alert alert-danger" style={{ fontSize: 12, padding: "10px 14px" }}>
                  <span>⚠️ Increase SIP by {formatINR(goal.monthlySIP * 1.6)} to get back on track</span>
                </div>
              )}

              <div style={{ display: "flex", gap: "var(--space-2)", marginTop: "var(--space-4)" }}>
                <button className="btn btn-secondary btn-sm" onClick={() => setEditingGoal(goal)} style={{ flex: 1, height: 36 }}>Edit Goal</button>
                <button className="btn btn-primary btn-sm" onClick={() => handleAskAI(goal.name)} style={{ flex: 1, padding: 0, height: 36 }}>Ask AI Advisor</button>
              </div>
            </div>
          );
        })}

        {/* Add goal card */}
        <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 200, border: "2px dashed var(--ink-10)", boxShadow: "none", cursor: "pointer", background: "transparent", transition: "all 0.2s" }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--teal)"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--ink-10)"}
          onClick={() => setShowAddGoal(true)}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 12, color: "var(--ink-20)" }}>+</div>
          <div style={{ fontWeight: 700, color: "var(--ink-60)" }}>Add New Goal</div>
          <div style={{ fontSize: 12, color: "var(--ink-20)", marginTop: 4 }}>Earn +30 XP Milestone</div>
        </div>
      </div>

      <Modal isOpen={showAddGoal} onClose={() => setShowAddGoal(false)} title="Create Financial Goal">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Goal Name</label>
            <input className="form-input" placeholder="e.g. Dream House, Retirement" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Target Amount (₹)</label>
              <input className="form-input" type="number" placeholder="50,00,000" />
            </div>
            <div className="form-group">
              <label className="form-label">Target Year</label>
              <input className="form-input" type="number" placeholder="2035" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Initial Savings (₹)</label>
            <input className="form-input" type="number" defaultValue="0" />
          </div>
          <button className="btn btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={saveNewGoal}>Save Goal & Earn XP 🎯</button>
        </div>
      </Modal>

      <Modal isOpen={!!editingGoal} onClose={() => setEditingGoal(null)} title={`Edit Goal: ${editingGoal?.name}`}>
        {editingGoal && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Target Amount (₹)</label>
              <input className="form-input" type="number" defaultValue={editingGoal.targetAmount} />
            </div>
            <div className="form-group">
              <label className="form-label">Target Date</label>
              <input className="form-input" type="text" defaultValue={editingGoal.targetDate} />
            </div>
            <div className="form-group">
              <label className="form-label">Monthly SIP (₹)</label>
              <input className="form-input" type="number" defaultValue={editingGoal.monthlySIP} />
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setEditingGoal(null)}>Update Goal</button>
              <button className="btn btn-danger btn-sm" onClick={() => setEditingGoal(null)}>Delete Goal</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
