"use client";

import { 
  X, AlertCircle, ShieldCheck, Heart, 
  TrendingUp, RefreshCw, BarChart3, Sparkles 
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function BehavioralBiasBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showCoaching, setShowCoaching] = useState(false);

  if (!isVisible) return null;

  const runCoaching = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowCoaching(true);
    }, 1200);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0, scale: 0.95 }}
      style={{ 
        marginBottom: 24, padding: "16px 24px", background: "var(--ink-80)", 
        borderRadius: 24, border: "2px solid rgba(0,201,167,0.3)",
        boxShadow: "0 12px 40px rgba(0,0,0,0.15)", overflow: "hidden", 
        position: "relative"
      }}
    >
      <div style={{ position: "absolute", top: 12, right: 12 }}>
        <button 
          onClick={() => setIsVisible(false)}
          style={{ background: "transparent", border: "none", color: "var(--ink-20)", cursor: "pointer" }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 48, height: 48, borderRadius: 16, background: "rgba(0,201,167,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Heart size={24} color="var(--teal)" fill="var(--teal-light)" />
        </div>
        
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 10, fontWeight: 800, background: "var(--teal)", color: "var(--ink)", padding: "2px 6px", borderRadius: 4, textTransform: "uppercase" }}>AI BIAS DETECTION</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--teal-light)" }}>Bias Detected: Anxiety Trading</span>
          </div>
          <div style={{ fontSize: 14, color: "var(--white)", opacity: 0.8, lineHeight: 1.5 }}>
            You&apos;ve checked your portfolio <strong>12 times</strong> today despite low market volatility. This behavior indicates <strong>monitoring bias</strong> which can lead to panic selling.
          </div>
        </div>

        <button 
          className="btn" 
          style={{ 
            background: "var(--teal)", color: "var(--ink)", fontWeight: 700,
            boxShadow: "0 4px 16px rgba(0,201,167,0.4)", height: 44, borderRadius: 14
          }}
          onClick={runCoaching}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? <RefreshCw size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
          {isAnalyzing ? "Analyzing..." : "Get AI Coaching"}
        </button>
      </div>

      <AnimatePresence>
        {showCoaching && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            style={{ marginTop: 20, padding: 20, background: "rgba(255,255,255,0.03)", borderRadius: 16, border: "1px solid rgba(255,255,255,0.05)" }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <Sparkles size={18} color="var(--teal)" style={{ marginTop: 2 }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--teal)", marginBottom: 8 }}>Gemini Coaching Voice:</div>
                <div style={{ fontSize: 14, color: "var(--white)", opacity: 0.9, lineHeight: 1.6, maxWidth: "800px" }}>
                  "Priya, take a deep breath. Short-term volatility is just noise. Your goals are 10+ years away. 
                  Checking frequently increases the perceived risk of your portfolio. Try setting a 'Portfolio Fast' 
                  for the next 48 hours to regain long-term perspective. Your 68% equity is robust; 
                  temporary dips are part of the wealth creation process."
                </div>
                <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                  <button className="btn btn-secondary btn-sm" style={{ background: "transparent", border: "1.5px solid var(--ink-40)", color: "var(--white)" }}>Set 48h Lockout ⏳</button>
                  <button className="btn btn-ghost btn-sm" style={{ color: "var(--ink-40)" }}>Learn more about мониторинг bias</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
