"use client";

import { useMemo, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Heart, ShieldCheck, TrendingUp, Sparkles, AlertCircle } from "lucide-react";
import { formatINR } from "@/lib/formatters";
import { motion, AnimatePresence } from "framer-motion";

const SCORE_BREAKDOWN = [
  { label: "Goal Setup", pts: 20, max: 20, color: "var(--teal)" },
  { label: "SIP Streak", pts: 15, max: 20, color: "var(--teal)" },
  { label: "Portfolio Diversity", pts: 20, max: 20, color: "var(--teal)" },
  { label: "Risk Profile Match", pts: 12, max: 20, color: "var(--gold)" },
  { label: "Asset Rebalancing", pts: 10, max: 20, color: "var(--coral)" },
];

export function FinancialHealthScore() {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);

  const totalScore = useMemo(() => SCORE_BREAKDOWN.reduce((s, b) => s + b.pts, 0), []);
  const scoreColor = totalScore >= 75 ? "var(--teal)" : totalScore >= 45 ? "var(--gold)" : "var(--coral)";
  const healthLabel = totalScore >= 75 ? "EXCELLENT" : totalScore >= 45 ? "GOOD" : "NEEDS CARE";

  return (
    <div className="card" style={{ padding: 24, textAlign: "center", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "rgba(0,201,167,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Heart size={18} color="var(--teal)" fill="var(--teal)" />
          </div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", textAlign: "left" }}>Financial Health</div>
        </div>
        <div style={{ fontSize: 11, fontWeight: 800, color: scoreColor, background: `${scoreColor}15`, padding: "2px 8px", borderRadius: 6 }}>{healthLabel}</div>
      </div>

      <div style={{ position: "relative", width: 140, height: 140, margin: "12px auto" }}>
        <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
          {/* Background circle */}
          <circle cx="50" cy="50" r="42" fill="none" stroke="var(--ink-05)" strokeWidth="10" />
          {/* Progress circle */}
          <motion.circle 
            initial={{ strokeDasharray: "0 264" }}
            animate={{ strokeDasharray: `${(totalScore / 100) * 264} 264` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            cx="50" cy="50" r="42" fill="none" stroke={scoreColor} 
            strokeWidth="10" strokeLinecap="round"
          />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: "var(--ink)", letterSpacing: "-0.04em", lineHeight: 1 }}>{totalScore}</div>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)" }}>/ 100</div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button 
          onClick={() => setShowBreakdown(!showBreakdown)}
          style={{ width: "100%", background: "var(--surface-2)", border: "1px solid var(--ink-10)", padding: "10px", borderRadius: 12, fontSize: 12, fontWeight: 700, color: "var(--ink-60)", cursor: "pointer" }}
        >
          {showBreakdown ? "Hide full breakdown" : "See why you scored this"}
        </button>

        <AnimatePresence>
          {showBreakdown && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ overflow: "hidden" }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "8px 0" }}>
                {SCORE_BREAKDOWN.map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                    <div style={{ color: "var(--ink-60)", textAlign: "left" }}>{item.label}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 40, height: 4, background: "var(--ink-05)", borderRadius: 2 }}>
                        <div style={{ width: `${(item.pts / item.max) * 100}%`, height: "100%", background: item.color, borderRadius: 2 }} />
                      </div>
                      <div style={{ fontWeight: 700, color: "var(--ink)", width: 45, textAlign: "right" }}>{item.pts} <span style={{ color: "var(--ink-20)" }}>/ {item.max}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          className="btn btn-primary" style={{ width: "100%", height: 44, gap: 8 }}
          onClick={() => setShowAIInsights(!showAIInsights)}
        >
          <Sparkles size={16} /> How to improve?
        </button>

        <AnimatePresence>
          {showAIInsights && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ 
                padding: "16px", background: "var(--teal-light)", borderRadius: 16, 
                border: "1.5px solid var(--teal)", textAlign: "left" 
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: "var(--teal-dark)", marginBottom: 8 }}>Weekly Improvement Plan:</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  "Increase retirement SIP by ₹3,500 to reach 20pts",
                  "Rebalance equity exposure to hit 75+ health score",
                  "Enable auto-pay for your SIPs to boost consistency"
                ].map((act, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 12, color: "var(--ink-80)", lineHeight: 1.4 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--teal)", marginTop: 6 }} />
                    {act}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
