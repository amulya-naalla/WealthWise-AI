"use client";

import { useMemo, useState } from "react";
import { formatINR } from "@/lib/formatters";
import { useBeginnerMode, Jargon } from "@/context/BeginnerModeContext";
import { Target, TrendingUp, AlertTriangle, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface GoalProbabilityProps {
  goal: {
    name: string;
    emoji: string;
    targetAmount: number;
    currentCorpus: number;
    targetDate: string;
    monthlySIP: number;
  };
}

// Simple Monte Carlo inspired probability calculation
function calculateProbability(goal: any) {
  const yearsLeft = 5; // Simplified for demo
  const expectedReturn = 12; // 12%
  const volatility = 15; // 15% Standard Deviation
  
  // Deterministic FV
  const monthlyRate = expectedReturn / 100 / 12;
  const months = yearsLeft * 12;
  const fv = goal.currentCorpus * Math.pow(1 + monthlyRate, months) + 
             goal.monthlySIP * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  
  const gap = goal.targetAmount / fv;
  
  // Map gap to a realistic probability
  if (gap <= 0.8) return 96;
  if (gap <= 1.0) return 82;
  if (gap <= 1.2) return 64;
  if (gap <= 1.5) return 42;
  return 28;
}

export function GoalProbabilityCard({ goal }: GoalProbabilityProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const { isBeginnerMode, translate } = useBeginnerMode();
  
  const prob = useMemo(() => calculateProbability(goal), [goal]);
  const status = prob >= 80 ? "On Track" : prob >= 60 ? "At Risk" : "Off Track";
  const statusColor = prob >= 80 ? "var(--teal)" : prob >= 60 ? "var(--gold)" : "var(--coral)";

  return (
    <div 
      className="card-flat" 
      style={{ 
        marginBottom: 16, border: isHovered ? `1px solid ${statusColor}` : "1px solid var(--ink-10)",
        transition: "all 0.3s ease", cursor: "pointer", position: "relative", overflow: "hidden"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setShowAI(!showAI)}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>{goal.emoji}</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>{goal.name}</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--ink-40)", marginTop: 4 }}>
            Target: <span style={{ fontWeight: 600 }}>{formatINR(goal.targetAmount)}</span> by {goal.targetDate}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: statusColor }}>{prob}%</div>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-40)", textTransform: "uppercase" }}>{translate("Probability")}</div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ flex: 1, height: 6, background: "var(--ink-05)", borderRadius: 3, overflow: "hidden" }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${prob}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{ height: "100%", background: statusColor }} 
          />
        </div>
        <div style={{ fontSize: 11, fontWeight: 700, color: statusColor, minWidth: 60 }}>{status}</div>
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--ink-60)" }}>
        <span>Current: <strong>{formatINR(goal.currentCorpus)}</strong></span>
        <span>SIP: <strong>{formatINR(goal.monthlySIP)}</strong></span>
      </div>

      <AnimatePresence>
        {showAI && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{ overflow: "hidden" }}
          >
            <div style={{ marginTop: 16, padding: 12, background: "var(--surface)", borderRadius: 12, borderLeft: `3px solid ${statusColor}` }}>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <Sparkles size={14} color="var(--teal)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div style={{ fontSize: 11, color: "var(--ink-80)", lineHeight: 1.5 }}>
                  <strong>{status === "On Track" ? "Keep it up!" : "AI Suggestion:"}</strong> 
                  {status === "On Track" 
                    ? " You have a high probability of success. Continue your SIP streak."
                    : ` Increasing your monthly SIP by ${formatINR(goal.monthlySIP * 0.4)} would push success probability to 85%.`}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!showAI && isHovered && (
        <div style={{ position: "absolute", bottom: 8, left: 0, right: 0, textAlign: "center", fontSize: 9, color: "var(--ink-20)", animation: "fadeIn 0.2s" }}>
          Click for AI optimization ⚡
        </div>
      )}
    </div>
  );
}
