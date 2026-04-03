"use client";

import { 
  X, Newspaper, TrendingUp, TrendingDown, 
  Circle, ChevronRight, Sparkles, RefreshCw 
} from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_NEWS = [
  { 
    id: 1, 
    asset: "Reliance Industries", 
    headline: "Reliance Retail signs master franchise agreement for Gap stores in India.", 
    sentiment: "bullish", 
    impact: "Positive impact on consumer business revenue. TP revised to ₹3,350.",
    time: "22m ago"
  },
  { 
    id: 2, 
    asset: "Mirae Asset Large Cap", 
    headline: "Mirae Asset revises holdings in top banking counters to favor HDFC Bank.", 
    sentiment: "neutral", 
    impact: "Strategic shift from PSU to Private banks. Aligning with your 12.4% HDFC stake.",
    time: "1h ago"
  },
  { 
    id: 3, 
    asset: "Bitcoin", 
    headline: "SEC delays decision on spot Ethereum ETF; crypto markets trade sideways.", 
    sentiment: "bearish", 
    impact: "Market nervous on regulatory delays. Expect ₹45L–48L range for BTC.",
    time: "3h ago"
  },
];

export function MarketPulseCard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [news, setNews] = useState(MOCK_NEWS);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      // Simulate real-time news update
    }, 1200);
  };

  return (
    <div className="card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--ink-05)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "var(--teal-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Newspaper size={18} color="var(--teal-dark)" />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>Market Pulse ⚡</div>
            <div style={{ fontSize: 11, color: "var(--ink-40)" }}>Real-time news summaries affecting your portfolio</div>
          </div>
        </div>
        
        <button 
          onClick={handleRefresh} 
          disabled={isRefreshing}
          style={{ 
            background: "var(--surface-2)", border: "1px solid var(--ink-10)", borderRadius: 8, 
            width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", 
            cursor: "pointer", color: "var(--teal-dark)" 
          }}
        >
          <RefreshCw size={14} className={isRefreshing ? "animate-spin" : ""} />
        </button>
      </div>

      <div style={{ padding: "0" }}>
        {news.map((item, index) => (
          <div 
            key={item.id} 
            style={{ 
              padding: "16px 20px", borderBottom: index < news.length - 1 ? "1px solid var(--ink-05)" : "none",
              cursor: "pointer", transition: "background 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = "rgba(0,201,167,0.02)"}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = "transparent"}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.sentiment === 'bullish' ? 'var(--teal)' : item.sentiment === 'bearish' ? 'var(--coral)' : 'var(--ink-20)', marginTop: 4 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", color: "var(--ink-40)", textTransform: "uppercase" }}>
                    {item.asset} · <span style={{ color: item.sentiment === 'bullish' ? 'var(--teal-dark)' : item.sentiment === 'bearish' ? 'var(--coral-dark)' : 'var(--ink-40)' }}>
                      {item.sentiment.toUpperCase()}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: "var(--ink-20)" }}>{item.time}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--ink)", lineHeight: 1.4, marginBottom: 8 }}>{item.headline}</div>
                
                <div style={{ 
                  padding: "8px 12px", background: "var(--surface-2)", borderRadius: 8, 
                  fontSize: 12, color: "var(--ink-60)", display: "flex", gap: 8, alignItems: "flex-start",
                  border: "1px solid var(--ink-05)"
                }}>
                  <Sparkles size={14} color="var(--teal)" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div><strong>AI Insight:</strong> {item.impact}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: "12px 20px", background: "var(--surface-2)", borderTop: "1px solid var(--ink-05)", textAlign: "center" }}>
        <button style={{ background: "none", border: "none", color: "var(--teal-dark)", fontSize: 12, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4, width: "100%" }}>
          View all market events <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
