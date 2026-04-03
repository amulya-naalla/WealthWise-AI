"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend, Area, AreaChart 
} from "recharts";
import { formatINR, formatINRFull } from "@/lib/formatters";
import { Info, Calculator, TrendingUp, Sparkles } from "lucide-react";

const ASSET_RETURNS: Record<string, number> = {
  "Nifty 50 Index": 13.5,
  "Flexi Cap MF": 15.2,
  "Small Cap MF": 18.5,
  "ELSS (Tax Saver)": 14.0,
  "Fixed Deposit": 7.1,
  "Gold (SGB)": 9.5,
  "Crypto (BTC/ETH)": 25.0,
};

export function InvestmentSimulator() {
  const [monthlySIP, setMonthlySIP] = useState(10000);
  const [lumpsum, setLumpsum] = useState(0);
  const [years, setYears] = useState(10);
  const [assetClass, setAssetClass] = useState("Nifty 50 Index");
  const [expectedReturn, setExpectedReturn] = useState(ASSET_RETURNS["Nifty 50 Index"]);

  const presets = [
    { name: "RETIREMENT: ₹25K for 20y", sip: 25000, dur: 20, asset: "Flexi Cap MF" },
    { name: "CHILD: ₹15K for 15y", sip: 15000, dur: 15, asset: "ELSS (Tax Saver)" },
    { name: "NIFTY50: ₹5K for 10y", sip: 5000, dur: 10, asset: "Nifty 50 Index" },
  ];

  const applyPreset = (p: typeof presets[0]) => {
    setMonthlySIP(p.sip);
    setYears(p.dur);
    setAssetClass(p.asset);
    setExpectedReturn(ASSET_RETURNS[p.asset]);
  };

  const chartData = useMemo(() => {
    const data = [];
    const monthlyRate = expectedReturn / 100 / 12;
    let totalSIP = lumpsum;
    let totalInvestedSIP = lumpsum;

    for (let year = 0; year <= years; year++) {
      if (year > 0) {
        // Simple compounding for visualization
        for (let m = 1; m <= 12; m++) {
          totalSIP = (totalSIP + monthlySIP) * (1 + monthlyRate);
          totalInvestedSIP += monthlySIP;
        }
      }
      data.push({
        year: `Year ${year}`,
        value: Math.round(totalSIP),
        invested: totalInvestedSIP,
      });
    }
    return data;
  }, [monthlySIP, lumpsum, years, expectedReturn]);

  const finalValue = chartData[chartData.length - 1].value;
  const totalInvested = chartData[chartData.length - 1].invested;
  const wealthGained = finalValue - totalInvested;

  return (
    <div className="card" style={{ padding: "var(--space-6)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: "var(--teal-light)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <TrendingUp size={20} color="var(--teal-dark)" />
        </div>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)" }}>What-if Investment Simulator</h2>
          <p style={{ fontSize: 12, color: "var(--ink-40)" }}>See how your wealth grows over time with compounding.</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 32 }}>
        {/* Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="form-group">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <label className="form-label">Monthly SIP</label>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--teal-dark)" }}>{formatINR(monthlySIP)}</span>
            </div>
            <input 
              type="range" className="form-range" min="1000" max="100000" step="1000"
              value={monthlySIP} onChange={(e) => setMonthlySIP(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <label className="form-label">Duration (Years)</label>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--teal-dark)" }}>{years}y</span>
            </div>
            <input 
              type="range" className="form-range" min="1" max="30" step="1"
              value={years} onChange={(e) => setYears(Number(e.target.value))}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Asset Class / Fund Type</label>
            <select 
              className="form-select" 
              value={assetClass} 
              onChange={(e) => {
                setAssetClass(e.target.value);
                setExpectedReturn(ASSET_RETURNS[e.target.value]);
              }}
            >
              {Object.keys(ASSET_RETURNS).map(k => <option key={k} value={k}>{k} (~{ASSET_RETURNS[k]}%)</option>)}
            </select>
          </div>

          <div style={{ marginTop: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-20)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>Quick Presets</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {presets.map(p => (
                <button 
                  key={p.name} 
                  onClick={() => applyPreset(p)}
                  style={{
                    padding: "10px 12px", borderRadius: 12, border: "1px solid var(--ink-10)",
                    background: "var(--surface-2)", fontSize: 12, fontWeight: 500, color: "var(--ink-60)",
                    textAlign: "left", cursor: "pointer", transition: "all 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = "var(--teal)"}
                  onMouseLeave={e => e.currentTarget.style.borderColor = "var(--ink-10)"}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results & Chart */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <div style={{ background: "var(--surface-2)", padding: 16, borderRadius: 16 }}>
              <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>TOTAL INVESTED</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--ink)" }}>{formatINRFull(totalInvested)}</div>
            </div>
            <div style={{ background: "var(--surface-2)", padding: 16, borderRadius: 16 }}>
              <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>EST. WEALTH GAINED</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--teal-dark)" }}>+{formatINRFull(wealthGained)}</div>
            </div>
            <div style={{ background: "var(--teal-light)", padding: 16, borderRadius: 16, border: "1.5px solid var(--teal)" }}>
              <div style={{ fontSize: 11, color: "var(--teal-dark)", fontWeight: 700, marginBottom: 4 }}>TOTAL VALUE</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "var(--ink)" }}>{formatINRFull(finalValue)}</div>
            </div>
          </div>

          <div style={{ height: 300, width: "100%", background: "var(--surface)", border: "1px solid var(--ink-05)", borderRadius: 16, padding: 16 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--teal)" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="var(--teal)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--ink-05)" />
                <XAxis dataKey="year" fontSize={11} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  formatter={(v: any) => [formatINRFull(v as number), "Estimated Value"]}
                  contentStyle={{ borderRadius: 12, border: "none", boxShadow: "var(--shadow-lg)" }}
                />
                <Area type="monotone" dataKey="value" stroke="var(--teal)" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                <Area type="monotone" dataKey="invested" stroke="var(--ink-10)" strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ 
            background: "var(--ink-05)", padding: "12px 16px", borderRadius: 12, 
            display: "flex", gap: 12, alignItems: "flex-start", border: "1px solid var(--ink-10)" 
          }}>
            <Sparkles size={16} color="var(--teal)" style={{ marginTop: 3 }} />
            <div style={{ fontSize: 13, color: "var(--ink-60)", lineHeight: 1.5 }}>
              <strong>AI Insight:</strong> Investing <strong>{formatINR(monthlySIP)}</strong> for <strong>{years} years</strong> at <strong>{expectedReturn}%</strong> could potentially grow your corpus by <strong>{(finalValue/totalInvested).toFixed(1)}x</strong>. 
              {years < 5 ? " Consider a longer duration to leverage the power of compounding." : " Great long term horizon!"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
