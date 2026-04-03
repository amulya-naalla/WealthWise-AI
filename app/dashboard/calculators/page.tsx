"use client";
import { useState, useCallback } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from "recharts";
import { formatINR } from "@/lib/formatters";

type CalcTab = "SIP" | "Lump Sum" | "Goal Reverse" | "Compare";

function SIPCalculator() {
  const [monthly, setMonthly] = useState(10000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const months = years * 12;
  const monthlyRate = rate / 100 / 12;
  const maturity = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  const invested = monthly * months;
  const gained = maturity - invested;

  const chartData = Array.from({ length: years }, (_, y) => {
    const m = (y + 1) * 12;
    const val = monthly * ((Math.pow(1 + monthlyRate, m) - 1) / monthlyRate) * (1 + monthlyRate);
    return { year: `Yr ${y + 1}`, value: Math.round(val), invested: monthly * m };
  });

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)" }}>
      <div>
        <h3 style={{ fontWeight: 600, marginBottom: "var(--space-6)" }}>SIP Calculator</h3>
        {[
          { label: "Monthly SIP Amount", value: monthly, min: 500, max: 100000, step: 500, set: setMonthly, prefix: "₹", format: (v: number) => formatINR(v) },
          { label: "Investment Tenure", value: years, min: 1, max: 30, step: 1, set: setYears, suffix: " years", format: (v: number) => `${v} years` },
          { label: "Expected Annual Return", value: rate, min: 4, max: 30, step: 0.5, set: setRate, suffix: "%", format: (v: number) => `${v}%` },
        ].map(f => (
          <div className="form-group" key={f.label} style={{ marginBottom: "var(--space-6)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <label className="form-label">{f.label}</label>
              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal-dark)" }}>{f.format(f.value)}</span>
            </div>
            <input type="range" className="form-range" min={f.min} max={f.max} step={f.step} value={f.value} onChange={e => f.set(Number(e.target.value))} />
          </div>
        ))}
      </div>
      <div>
        <div className="metric-card gain-card" style={{ marginBottom: "var(--space-4)" }}>
          <div className="metric-label">Maturity Value</div>
          <div className="metric-value" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-3xl)" }}>{formatINR(maturity)}</div>
          <div className="metric-change up">+{formatINR(gained)} wealth gained</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)", marginBottom: "var(--space-5)" }}>
          <div className="card-flat">
            <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>TOTAL INVESTED</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{formatINR(invested)}</div>
          </div>
          <div className="card-flat">
            <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>WEALTH GAINED</div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal)" }}>{formatINR(gained)}</div>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00C9A7" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#00C9A7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="year" tick={{ fontSize: 10 }} />
            <YAxis hide />
            <Tooltip formatter={(v: number) => formatINR(v)} />
            <Area type="monotone" dataKey="invested" stroke="#E4E8F0" fill="#E4E8F0" name="Invested" />
            <Area type="monotone" dataKey="value" stroke="#00C9A7" fill="url(#g1)" name="Maturity" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function LumpSumCalculator() {
  const [amount, setAmount] = useState(100000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const maturity = amount * Math.pow(1 + rate / 100, years);
  const gained = maturity - amount;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)" }}>
      <div>
        <h3 style={{ fontWeight: 600, marginBottom: "var(--space-6)" }}>Lump Sum Calculator</h3>
        {[
          { label: "One-Time Investment", value: amount, min: 1000, max: 10000000, step: 1000, set: setAmount, format: (v: number) => formatINR(v) },
          { label: "Investment Tenure", value: years, min: 1, max: 30, step: 1, set: setYears, format: (v: number) => `${v} years` },
          { label: "Expected Annual Return", value: rate, min: 4, max: 30, step: 0.5, set: setRate, format: (v: number) => `${v}%` },
        ].map(f => (
          <div key={f.label} style={{ marginBottom: "var(--space-6)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <label className="form-label">{f.label}</label>
              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal-dark)" }}>{f.format(f.value)}</span>
            </div>
            <input type="range" className="form-range" min={f.min} max={f.max} step={f.step} value={f.value} onChange={e => f.set(Number(e.target.value))} />
          </div>
        ))}
      </div>
      <div>
        <div className="metric-card gain-card" style={{ marginBottom: "var(--space-4)" }}>
          <div className="metric-label">Maturity Value</div>
          <div className="metric-value" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-3xl)" }}>{formatINR(maturity)}</div>
          <div className="metric-change up">+{formatINR(gained)} (+{((gained / amount) * 100).toFixed(0)}%)</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-3)" }}>
          <div className="card-flat"><div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>INVESTED</div><div style={{ fontFamily: "var(--font-mono)", fontWeight: 600 }}>{formatINR(amount)}</div></div>
          <div className="card-flat"><div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>GAINED</div><div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal)" }}>{formatINR(gained)}</div></div>
        </div>
      </div>
    </div>
  );
}

function GoalReverseCalculator() {
  const [target, setTarget] = useState(5000000);
  const [yearsTillGoal, setYearsTillGoal] = useState(10);

  const rates = [8, 10, 12, 14];
  const calc = (r: number) => {
    const months = yearsTillGoal * 12;
    const mr = r / 100 / 12;
    return target / (((Math.pow(1 + mr, months) - 1) / mr) * (1 + mr));
  };

  return (
    <div>
      <h3 style={{ fontWeight: 600, marginBottom: "var(--space-6)" }}>Goal-Based Reverse Calculator</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)", marginBottom: "var(--space-8)" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <label className="form-label">Target Corpus</label>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal-dark)" }}>{formatINR(target)}</span>
          </div>
          <input type="range" className="form-range" min={100000} max={50000000} step={100000} value={target} onChange={e => setTarget(Number(e.target.value))} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <label className="form-label">Timeline</label>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal-dark)" }}>{yearsTillGoal} years</span>
          </div>
          <input type="range" className="form-range" min={1} max={30} step={1} value={yearsTillGoal} onChange={e => setYearsTillGoal(Number(e.target.value))} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-4)" }}>
        {rates.map(r => (
          <div key={r} className="card-flat" style={{ textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 8 }}>At {r}% p.a.</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 18, fontWeight: 600, color: "var(--teal)" }}>{formatINR(calc(r))}</div>
            <div style={{ fontSize: 12, color: "var(--ink-40)", marginTop: 4 }}>/ month</div>
          </div>
        ))}
      </div>
      <div className="alert alert-info" style={{ marginTop: "var(--space-5)" }}>
        <span>💡 To accumulate <strong>{formatINR(target)}</strong> in <strong>{yearsTillGoal} years</strong>, start a SIP between {formatINR(calc(12))} – {formatINR(calc(8))} per month depending on your expected returns.</span>
      </div>
    </div>
  );
}

function CompareCalculator() {
  const [amount, setAmount] = useState(10000);
  const [years, setYears] = useState(10);

  const assetClasses = [
    { name: "Equity MF", rate: 12, color: "#3B82F6" },
    { name: "Index Fund", rate: 11, color: "#00C9A7" },
    { name: "Fixed Deposit", rate: 7, color: "#F5A623" },
    { name: "Gold", rate: 9, color: "#EAB308" },
  ];

  const months = years * 12;
  const mr = (r: number) => r / 100 / 12;
  const sipVal = (r: number) => amount * ((Math.pow(1 + mr(r), months) - 1) / mr(r)) * (1 + mr(r));

  const chartData = Array.from({ length: years }, (_, y) => {
    const m = (y + 1) * 12;
    const row: any = { year: `Yr ${y + 1}` };
    assetClasses.forEach(a => {
      row[a.name] = Math.round(amount * ((Math.pow(1 + mr(a.rate), m) - 1) / mr(a.rate)) * (1 + mr(a.rate)));
    });
    return row;
  });

  return (
    <div>
      <h3 style={{ fontWeight: 600, marginBottom: "var(--space-6)" }}>Asset Class Comparison</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-8)", marginBottom: "var(--space-8)" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <label className="form-label">Monthly SIP</label>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal-dark)" }}>{formatINR(amount)}</span>
          </div>
          <input type="range" className="form-range" min={500} max={100000} step={500} value={amount} onChange={e => setAmount(Number(e.target.value))} />
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <label className="form-label">Tenure</label>
            <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, color: "var(--teal-dark)" }}>{years} years</span>
          </div>
          <input type="range" className="form-range" min={1} max={30} step={1} value={years} onChange={e => setYears(Number(e.target.value))} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--space-3)", marginBottom: "var(--space-6)" }}>
        {assetClasses.map(a => (
          <div key={a.name} className="metric-card" style={{ borderTop: `3px solid ${a.color}` }}>
            <div className="metric-label">{a.name} ({a.rate}%)</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 16, fontWeight: 600, marginTop: 8 }}>{formatINR(sipVal(a.rate))}</div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData}>
          <XAxis dataKey="year" tick={{ fontSize: 10 }} />
          <YAxis tickFormatter={(v) => formatINR(v)} tick={{ fontSize: 10 }} />
          <Tooltip formatter={(v: number) => formatINR(v)} />
          <Legend />
          {assetClasses.map(a => <Bar key={a.name} dataKey={a.name} fill={a.color} radius={[4, 4, 0, 0]} />)}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

const TABS: CalcTab[] = ["SIP", "Lump Sum", "Goal Reverse", "Compare"];

export default function CalculatorsPage() {
  const [activeTab, setActiveTab] = useState<CalcTab>("SIP");
  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Investment Calculators</h1>
        <p className="page-desc">Plan your financial future with precision. All values in INR.</p>
      </div>
      <div className="card">
        <div className="tabs" style={{ marginBottom: "var(--space-8)" }}>
          {TABS.map(tab => (
            <button key={tab} className={`tab-item${activeTab === tab ? " active" : ""}`} onClick={() => setActiveTab(tab)}>{tab}</button>
          ))}
        </div>
        {activeTab === "SIP" && <SIPCalculator />}
        {activeTab === "Lump Sum" && <LumpSumCalculator />}
        {activeTab === "Goal Reverse" && <GoalReverseCalculator />}
        {activeTab === "Compare" && <CompareCalculator />}
      </div>
    </div>
  );
}
