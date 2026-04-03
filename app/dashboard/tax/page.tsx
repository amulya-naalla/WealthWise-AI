"use client";
import { useState } from "react";
import { formatINR } from "@/lib/formatters";
import { Modal } from "@/components/shared/Modal";
import { XPToast } from "@/components/gamification/XPToast";
import confetti from "canvas-confetti";

const elssTotal = 65000;
const elssLimit = 150000;
const elssUsed = Math.round((elssTotal / elssLimit) * 100);

const fyEnd = new Date("2026-03-31");
const today = new Date();
const daysLeft = Math.max(0, Math.ceil((fyEnd.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));

const initialChecklist = [
  { id: 1, done: true, task: "Invest in ELSS for 80C benefit" },
  { id: 2, done: false, task: `Exhaust remaining 80C limit — ${formatINR(elssLimit - elssTotal)} left` },
  { id: 3, done: true, task: "Review LTCG — tax only on gains above ₹1L" },
  { id: 4, done: false, task: "Consider tax-loss harvesting on losing positions" },
  { id: 5, done: false, task: "File advance tax if applicable" },
];

const capitalGains = [
  { name: "Mirae Asset Large Cap", type: "LTCG", buyDate: "Jan 2024", sellDate: "Feb 2026", gain: 48000, taxable: true },
  { name: "Infosys", type: "STCG", buyDate: "Jul 2025", sellDate: "Dec 2025", gain: -8200, taxable: false },
  { name: "HDFC Flexi Cap", type: "LTCG", buyDate: "Mar 2023", sellDate: "Apr 2025", gain: 22000, taxable: true },
];

const taxLossHarvesting = [
  { name: "Bitcoin (BTC)", currentLoss: -21600, gainToOffset: 70000, estimatedTaxSaving: 3240 },
  { name: "Ethereum (ETH)", currentLoss: -16000, gainToOffset: 54000, estimatedTaxSaving: 2400 },
  { name: "Infosys", currentLoss: -8200, gainToOffset: 30000, estimatedTaxSaving: 1230 },
];

const ltcgTotal = capitalGains.filter(g => g.type === "LTCG" && g.gain > 0).reduce((s, g) => s + g.gain, 0);
const stcgTotal = capitalGains.filter(g => g.type === "STCG" && g.gain > 0).reduce((s, g) => s + g.gain, 0);
const ltcgTax = Math.max(0, (ltcgTotal - 100000) * 0.10);
const stcgTax = stcgTotal * 0.15;

export default function TaxPage() {
  const [checklist, setChecklist] = useState(initialChecklist);
  const [showReviewModal, setShowReviewModal] = useState<string | null>(null);
  const [showXP, setShowXP] = useState<{ xp: number; msg: string } | null>(null);

  const toggleCheck = (id: number) => {
    const item = checklist.find(i => i.id === id);
    if (!item?.done) {
      setShowXP({ xp: 10, msg: "Tax task completed! 💼" });
    }
    setChecklist(prev => prev.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const confirmHarvest = () => {
    setShowReviewModal(null);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#F5A623", "#00C9A7"]
    });
    setShowXP({ xp: 50, msg: "Tax optimized! Strategy: Tax-Loss Harvesting 🪙" });
  };

  return (
    <div className="page-wrapper animate-fade-in">
      {showXP && <XPToast xp={showXP.xp} message={showXP.msg} onComplete={() => setShowXP(null)} />}
      
      <div className="page-header">
        <h1 className="page-title">Tax Planner</h1>
        <p className="page-desc">FY 2025–26 · Optimize your taxes before March 31</p>
      </div>

      {/* FY Countdown */}
      <div className="alert alert-warning" style={{ marginBottom: "var(--space-6)" }}>
        <div style={{ fontSize: 20 }}>⏰</div>
        <div>
          <div className="alert-title">Financial Year End: March 31, 2026</div>
          <div style={{ fontSize: 13 }}>
            {daysLeft > 0 ? `${daysLeft} days remaining` : "FY ended"} to complete tax-saving investments and file ITR.
            Don&apos;t miss the 80C deadline!
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="card" style={{ marginBottom: "var(--space-5)" }}>
        <div className="card-title" style={{ marginBottom: "var(--space-4)" }}>📋 FY Deadline Checklist</div>
        {checklist.map((item, i) => (
          <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < checklist.length - 1 ? "1.5px solid var(--ink-05)" : "none", cursor: "pointer" }} onClick={() => toggleCheck(item.id)}>
            <div style={{ width: 22, height: 22, borderRadius: 8, background: item.done ? "var(--teal-light)" : "var(--surface-2)", border: `2.5px solid ${item.done ? "var(--teal)" : "var(--ink-10)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "var(--teal)", flexShrink: 0 }}>
              {item.done ? "✓" : ""}
            </div>
            <span style={{ fontSize: 14, fontWeight: item.done ? 400 : 500, color: item.done ? "var(--ink-40)" : "var(--ink)", textDecoration: item.done ? "line-through" : "none" }}>{item.task}</span>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-6)" }}>
        {/* Section 80C Tracker */}
        <div className="card">
          <div className="card-header">
            <div className="card-title" style={{ fontSize: 16 }}>📊 Section 80C Tracker</div>
            <span className="badge badge-gold" style={{ background: "rgba(245,166,35,0.1)", color: "#92600A", border: "1px solid rgba(245,166,35,0.2)" }}>{elssUsed}% Used</span>
          </div>
          <div style={{ marginBottom: "var(--space-4)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 13 }}>
              <span style={{ color: "var(--ink-60)", fontWeight: 500 }}>ELSS invested this FY</span>
              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700 }}>{formatINR(elssTotal)}</span>
            </div>
            <div className="progress-bar progress-thick" style={{ height: 10, borderRadius: 5 }}>
              <div className="progress-fill warning" style={{ width: `${elssUsed}%`, borderRadius: 5 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 12, color: "var(--ink-40)" }}>
              <span>{formatINR(elssTotal)} invested</span>
              <span>Limit: {formatINR(elssLimit)}</span>
            </div>
          </div>
          <div className="card-flat" style={{ border: "1.5px solid var(--gold-light)", background: "rgba(245,166,35,0.03)" }}>
            <div>
              <div style={{ fontWeight: 700, color: "#92600A", fontSize: 13, marginBottom: 4 }}>₹85,000 headroom remaining</div>
              <div style={{ fontSize: 12, color: "var(--ink-60)", lineHeight: 1.5 }}>Add {formatINR(elssLimit - elssTotal)} more in ELSS to max your 80C benefit. Tax saving: ~₹26,000 (30% bracket).</div>
            </div>
          </div>
        </div>

        {/* Capital Gains Summary */}
        <div className="card">
          <div className="card-header">
            <div className="card-title" style={{ fontSize: 16 }}>💰 Capital Gains Summary</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)", marginBottom: "var(--space-5)" }}>
            <div className="card-flat">
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 8 }}>LTCG (10% ABOVE ₹1L)</div>
              <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 18, color: "var(--teal-dark)" }}>{formatINR(ltcgTotal)}</div>
              <div style={{ fontSize: 11, color: "var(--coral)", fontWeight: 600, marginTop: 4 }}>Tax: {formatINR(ltcgTax)}</div>
            </div>
            <div className="card-flat">
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 8 }}>STCG (15%)</div>
              <div style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 18, color: "var(--ink)" }}>{formatINR(stcgTotal)}</div>
              <div style={{ fontSize: 11, color: "var(--coral)", fontWeight: 600, marginTop: 4 }}>Tax: {formatINR(stcgTax)}</div>
            </div>
          </div>
          <div className="table-wrapper" style={{ borderRadius: 12, border: "1px solid var(--ink-05)" }}>
            <table className="data-table">
              <thead><tr style={{ background: "var(--surface-2)" }}><th>Asset</th><th>Type</th><th style={{ textAlign: "right" }}>Gain / Loss</th></tr></thead>
              <tbody>
                {capitalGains.map((g, i) => (
                  <tr key={i}>
                    <td style={{ fontSize: 13, fontWeight: 500 }}>{g.name}</td>
                    <td><span className={`badge ${g.type === "LTCG" ? "badge-teal" : "badge-gold"}`}>{g.type}</span></td>
                    <td className={`td-number ${g.gain >= 0 ? "td-gain" : "td-loss"}`} style={{ fontWeight: 600 }}>{g.gain >= 0 ? "+" : ""}{formatINR(g.gain)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Tax-Loss Harvesting */}
      <div className="card" style={{ marginTop: "var(--space-6)" }}>
        <div className="card-header">
          <div>
            <div className="card-title" style={{ fontSize: 18 }}>🔄 Tax-Loss Harvesting Opportunities</div>
            <div className="card-subtitle" style={{ fontSize: 13 }}>Sell losing positions to offset capital gains and reduce tax liability</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", marginBottom: 4 }}>POTENTIAL SAVING</div>
            <span className="badge badge-coral" style={{ fontSize: 14, padding: "6px 12px", border: "1px solid rgba(239,68,68,0.2)" }}>{formatINR(taxLossHarvesting.reduce((s, t) => s + t.estimatedTaxSaving, 0))}</span>
          </div>
        </div>
        <div className="table-wrapper" style={{ border: "1px solid var(--ink-05)", borderRadius: 16, overflow: "hidden" }}>
          <table className="data-table">
            <thead><tr style={{ background: "var(--surface-2)" }}>
              <th>Holding</th>
              <th style={{ textAlign: "right" }}>Current Loss</th>
              <th style={{ textAlign: "right" }}>Gain Offset</th>
              <th style={{ textAlign: "right" }}>Est. Tax Saving</th>
              <th style={{ textAlign: "right" }}>Action</th>
            </tr></thead>
            <tbody>
              {taxLossHarvesting.map((t, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{t.name}</td>
                  <td className="td-number td-loss" style={{ fontWeight: 600 }}>{formatINR(t.currentLoss)}</td>
                  <td className="td-number">{formatINR(t.gainToOffset)}</td>
                  <td className="td-number td-gain" style={{ fontWeight: 700 }}>+{formatINR(t.estimatedTaxSaving)}</td>
                  <td style={{ textAlign: "right" }}>
                    <button 
                      className="btn btn-primary btn-sm" 
                      style={{ height: 32, borderRadius: 8, fontSize: 12 }}
                      onClick={() => setShowReviewModal(t.name)}
                    >
                      Review Strategy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!showReviewModal} onClose={() => setShowReviewModal(null)} title={`Review: ${showReviewModal}`}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="alert alert-info">
            <div style={{ fontSize: 13 }}>Selling <strong>{showReviewModal}</strong> will realize a loss that can offset your LTCG/STCG, directly reducing your tax liability for this FY.</div>
          </div>
          <div style={{ background: "var(--surface-2)", padding: 20, borderRadius: 16, border: "1.5px solid var(--ink-05)" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-40)", marginBottom: 12, textTransform: "uppercase" }}>Impact Analysis</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
              <span style={{ color: "var(--ink-60)" }}>Taxable Gain Offset</span>
              <span style={{ fontWeight: 700 }}>₹70,000</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, pt: 12, borderTop: "1px dashed var(--ink-10)" }}>
              <span style={{ fontWeight: 500 }}>Estimated Tax Saved</span>
              <span style={{ fontWeight: 800, color: "var(--teal-dark)", fontSize: 16 }}>₹3,240</span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
            <button className="btn btn-primary" style={{ flex: 1, borderRadius: 12 }} onClick={confirmHarvest}>Confirm Sell & Earn XP</button>
            <button className="btn btn-secondary" style={{ flex: 1, borderRadius: 12 }} onClick={() => setShowReviewModal(null)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
