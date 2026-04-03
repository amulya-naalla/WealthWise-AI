"use client";

import { useState } from "react";
import { 
  X, ChevronDown, ChevronUp, AlertCircle, AlertTriangle, 
  TrendingUp, TrendingDown, RefreshCw, BarChart3, Sparkles 
} from "lucide-react";
import { formatINR, formatINRFull } from "@/lib/formatters";
import { motion, AnimatePresence } from "framer-motion";
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend 
} from "recharts";

const TARGET_ALLOCATION = [
  { name: "Equities", value: 60, color: "#00C9A7" },
  { name: "Debt/FD", value: 20, color: "#F5A623" },
  { name: "Gold", value: 10, color: "#EAB308" },
  { name: "Crypto", value: 5, color: "#7C5CBF" },
  { name: "Cash", value: 5, color: "#3B82F6" },
];

const CURRENT_ALLOCATION = [
  { name: "Equities", value: 68, color: "#00C9A7" }, // Drifted +8%
  { name: "Debt/FD", value: 15, color: "#F5A623" }, // Drifted -5%
  { name: "Gold", value: 8, color: "#EAB308" },  // Drifted -2%
  { name: "Crypto", value: 7, color: "#7C5CBF" },  // Drifted +2%
  { name: "Cash", value: 2, color: "#3B82F6" },  // Drifted -3%
];

export function PortfolioDriftAlert() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAIInsights, setShowAIInsights] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isVisible) return null;

  const handleAIDiagnosis = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowAIInsights(true);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      className="alert alert-warning"
      style={{ 
        flexDirection: "column", gap: 0, padding: 0, overflow: "hidden", 
        border: "1.5px solid var(--gold)", background: "var(--surface)",
        marginBottom: 24, boxShadow: "var(--shadow-md)"
      }}
    >
      {/* Alert Header */}
      <div style={{ 
        display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", 
        width: "100%", background: "rgba(245,166,35,0.08)", borderBottom: isExpanded ? "1px solid var(--ink-05)" : "none"
      }}>
        <div style={{ 
          width: 32, height: 32, borderRadius: 10, background: "var(--gold-light)", 
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 
        }}>
          <AlertCircle size={18} color="var(--gold)" />
        </div>
        
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink)" }}>Portfolio Drift Detected: +8% Equity Surplus</div>
          <div style={{ fontSize: 12, color: "var(--ink-40)" }}>Your asset allocation has deviated significantly from your target profile.</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button 
            className="btn btn-secondary btn-sm" 
            style={{ height: 32, background: "var(--surface)", borderRadius: 10, padding: "0 10px", fontSize: 11, fontWeight: 700 }}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Hide details" : "Show details"}
            {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          
          <button 
            style={{ 
              background: "transparent", border: "none", cursor: "pointer", 
              padding: 4, color: "var(--ink-20)", display: "flex" 
            }}
            onClick={() => setIsVisible(false)}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            style={{ padding: "0 20px 24px", width: "100%" }}
          >
            <div style={{ height: 1, background: "var(--ink-05)", margin: "0 -20px 20px" }} />
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
              {/* Target Chart */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-40)", marginBottom: 16, textAlign: "center", textTransform: "uppercase" }}>Target Allocation</div>
                <div style={{ height: 180, position: "relative" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={TARGET_ALLOCATION} 
                        innerRadius={55} outerRadius={75} 
                        paddingAngle={5} dataKey="value"
                        animationDuration={1000}
                      >
                        {TARGET_ALLOCATION.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: "var(--ink-40)" }}>IDEAL</div>
                  </div>
                </div>
              </div>

              {/* Current Chart */}
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--gold)", marginBottom: 16, textAlign: "center", textTransform: "uppercase" }}>Current Drifted</div>
                <div style={{ height: 180, position: "relative" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie 
                        data={CURRENT_ALLOCATION} 
                        innerRadius={55} outerRadius={85} 
                        paddingAngle={5} dataKey="value"
                        animationDuration={1000}
                      >
                        {CURRENT_ALLOCATION.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: "var(--coral-dark)" }}>+8%</div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ 
              marginTop: 20, padding: 16, background: "var(--surface-2)", 
              borderRadius: 16, border: "1px dashed var(--ink-10)" 
            }}>
              <div style={{ fontSize: 13, color: "var(--ink-60)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <AlertTriangle size={16} color="var(--gold)" />
                  Equities are now <strong>68%</strong> of your portfolio. Target was <strong>60%</strong>.
                </span>
                
                <button 
                  className="btn btn-primary btn-sm"
                  style={{ gap: 6 }}
                  onClick={handleAIDiagnosis}
                  disabled={isGenerating}
                >
                  {isGenerating ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                  {isGenerating ? "Analyzing..." : "AI Rebalance Plan"}
                </button>
              </div>

              {showAIInsights && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    marginTop: 16, padding: "14px 16px", background: "var(--surface)", 
                    borderRadius: 12, borderLeft: "4px solid var(--teal)",
                    boxShadow: "var(--shadow-sm)"
                  }}
                >
                  <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <Sparkles size={16} color="var(--teal)" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>Gemini AI Rebalancing Strategy:</div>
                      <div style={{ fontSize: 12, color: "var(--ink-60)", lineHeight: 1.6 }}>
                        1. <strong>Harvest Gains:</strong> Sell ₹1,45,000 of your Top 3 stocks (Reliance/Tata Motors) to bring equity back to 60%.<br />
                        2. <strong>Replenish Reserves:</strong> Shift ₹80,000 into SBI FD and ₹65,000 into AAA Liquid Debt Fund.<br />
                        3. <strong>Goal Protection:</strong> This rebalance lowers your portfolio beta from 1.15 to 0.98, protecting your upcoming Home Goal.
                      </div>
                      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                        <button className="btn btn-secondary btn-sm" style={{ border: "1px solid var(--teal-glow)", color: "var(--teal-dark)", fontSize: 11 }}>Apply Partially</button>
                        <button className="btn btn-primary btn-sm" style={{ fontSize: 11, background: "var(--teal)", color: "var(--ink)" }}>Auto-Execute Sell ⚡</button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
