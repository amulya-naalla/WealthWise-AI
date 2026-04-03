"use client";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { formatINR, formatPnL, formatPct } from "@/lib/formatters";
import { 
  mockPortfolioSummary, mockPortfolioHistory,
  mockGoals,
} from "@/lib/mockData";
import { Modal } from "@/components/shared/Modal";
import { GamificationHeader } from "@/components/dashboard/GamificationHeader";
import { InvestmentSimulator } from "@/components/dashboard/InvestmentSimulator";
import { PortfolioDriftAlert } from "@/components/dashboard/PortfolioDriftAlert";
import { MarketPulseCard } from "@/components/dashboard/MarketPulseCard";
import { FinancialHealthScore } from "@/components/dashboard/FinancialHealthScore";
import { BehavioralBiasBanner } from "@/components/dashboard/BehavioralBiasBanner";
import { useBeginnerMode, Jargon } from "@/context/BeginnerModeContext";
import { GoalProbabilityCard } from "@/components/dashboard/GoalProbabilityCard";
import { PortfolioImporter } from "@/components/dashboard/PortfolioImporter";

const TIME_PERIODS = ["1W", "1M", "3M", "6M", "1Y", "All"] as const;
type Period = typeof TIME_PERIODS[number];

function MetricCard({ label, value, change, changeLabel, type = "default", isPnL = false }: { 
  label: string; value: string; change: string; changeLabel: string; type?: string; isPnL?: boolean 
}) {
  const { translate } = useBeginnerMode();
  return (
    <div className={`metric-card ${type}-card animate-fade-in`}>
      <div className="metric-label">{translate(label)}</div>
      <div className="metric-value" style={{ fontFamily: "var(--font-mono)" }}>{value}</div>
      <div className={`metric-change ${isPnL ? "up" : ""}`}>
        {isPnL && <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7"/></svg>}
        {change} {changeLabel}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [period, setPeriod] = useState<Period>("3M");
  const [showHoldingsModal, setShowHoldingsModal] = useState(false);
  const [showGoalsModal, setShowGoalsModal] = useState(false);
  const { translate } = useBeginnerMode();
  
  const chartData = mockPortfolioHistory[period];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload?.length) {
      return (
        <div style={{ background: "var(--surface)", border: "1px solid var(--ink-10)", borderRadius: "var(--radius-lg)", padding: "10px 14px", boxShadow: "var(--shadow-md)" }}>
          <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>{label}</div>
          <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600, color: "var(--teal)" }}>{formatINR(payload[0].value)}</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <BehavioralBiasBanner />
      <GamificationHeader />
      <PortfolioDriftAlert />

      {/* METRIC CARDS */}
      <div className="metrics-grid stagger">
        <MetricCard 
          label="Total Portfolio Value" 
          value={formatINR(mockPortfolioSummary.totalValue)} 
          change={`${formatPnL(mockPortfolioSummary.allTimePnL)} (${mockPortfolioSummary.allTimePnLPct}%)`}
          changeLabel="all time"
          type="gain"
          isPnL={true}
        />
        <MetricCard 
          label="Today's P&L" 
          value={`+${formatINR(mockPortfolioSummary.todayPnL)}`} 
          change={`+${mockPortfolioSummary.todayPnLPct}%`}
          changeLabel="today"
          isPnL={true}
        />
        <MetricCard 
          label="Monthly SIP" 
          value={formatINR(mockPortfolioSummary.monthlySIP)} 
          change={`Next: ${mockPortfolioSummary.sipNextDate}`}
          changeLabel=""
        />
        <MetricCard 
          label="Active Goals" 
          value={String(mockPortfolioSummary.activeGoals)} 
          change="2 on track · 1 at risk"
          changeLabel=""
          type="info"
        />
      </div>

      {/* MAIN COLS */}
      <div className="dashboard-cols" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "var(--space-6)" }}>
        {/* LEFT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
          {/* Portfolio Chart - Net Worth Tracking */}
          <div className="card">
            <div className="card-header">
              <div>
                <div className="card-title">{translate("Historical Net Worth")}</div>
                <div className="card-subtitle">{translate("Total invested")}: {formatINR(mockPortfolioSummary.totalInvested)}</div>
              </div>
              <div className="time-filters">
                {TIME_PERIODS.map(p => (
                  <button key={p} className={`time-filter-btn${period === p ? " active" : ""}`} onClick={() => setPeriod(p)}>{p}</button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00C9A7" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#00C9A7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "var(--ink-40)" }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="value" stroke="#00C9A7" strokeWidth={2.5} fill="url(#tealGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <InvestmentSimulator />

          {/* 📥 Portfolio Importer */}
          <PortfolioImporter />

          {/* Top Holdings Table */}
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "var(--space-5) var(--space-6) var(--space-4)" }}>
              <div className="card-header" style={{ marginBottom: 0 }}>
                <div className="card-title">{translate("Top Holdings")}</div>
                <button 
                  onClick={() => setShowHoldingsModal(true)}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "var(--teal-dark)", fontWeight: 500 }}
                >
                  View all →
                </button>
              </div>
            </div>
            <div className="table-wrapper" style={{ borderRadius: 0, border: "none", borderTop: "1px solid var(--ink-10)" }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Instrument</th>
                    <th style={{ textAlign: "right" }}><Jargon>Invested</Jargon></th>
                    <th style={{ textAlign: "right" }}>Current</th>
                    <th style={{ textAlign: "right" }}><Jargon term="XIRR">Returns</Jargon></th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { icon: "MF", bg: "var(--sky-light)", fg: "#1D4ED8", name: "Mirae Asset Large Cap", sub: "Large Cap · SIP ₹8,000/mo", inv: 320000, cur: 384000, pnl: 64000, pct: 20.0 },
                    { icon: "ST", bg: "var(--teal-light)", fg: "var(--teal-dark)", name: "Reliance Industries", sub: "NSE · 50 shares", inv: 140000, cur: 152500, pnl: 12500, pct: 8.9 },
                    { icon: "Au", bg: "#FEF9C3", fg: "#854D0E", name: "Sovereign Gold Bond", sub: "Gold · 50 units", inv: 350000, cur: 382000, pnl: 32000, pct: 9.1 },
                    { icon: "FD", bg: "var(--gold-light)", fg: "#92600A", name: "SBI Fixed Deposit", sub: "FD · Matures Jun 2027", inv: 500000, cur: 535000, pnl: 35000, pct: 7.0 },
                  ].map((h) => (
                    <tr key={h.name}>
                      <td>
                        <div className="td-instrument">
                          <div className="instrument-icon" style={{ background: h.bg, color: h.fg }}>{h.icon}</div>
                          <div>
                            <div className="instrument-name">{h.name}</div>
                            <div className="instrument-sub">{h.sub}</div>
                          </div>
                        </div>
                      </td>
                      <td className="td-number">{formatINR(h.inv)}</td>
                      <td className="td-number">{formatINR(h.cur)}</td>
                      <td className={`td-number ${h.pct >= 0 ? "td-gain" : "td-loss"}`}>{formatPct(h.pct)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
          <FinancialHealthScore />
          <MarketPulseCard />

          {/* Goal Success Probability Calculator */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Goal Success Probabiliy</div>
              <button 
                onClick={() => setShowGoalsModal(true)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "var(--teal-dark)", fontWeight: 500 }}
              >
                View all →
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {mockGoals.map(g => <GoalProbabilityCard key={g.id} goal={g} />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
