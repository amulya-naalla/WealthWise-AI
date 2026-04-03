"use client";
import { useState } from "react";
import { formatINR, formatPct, formatPnL } from "@/lib/formatters";
import { mockMutualFunds, mockStocks, mockFDs, mockGold, mockCrypto } from "@/lib/mockData";
import { Modal } from "@/components/shared/Modal";

const TABS = ["Mutual Funds", "Stocks", "Fixed Deposits", "Gold / ETF", "Crypto"];

function MFTable() {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead><tr>
          <th>Fund Name</th><th style={{ textAlign: "right" }}>NAV</th>
          <th style={{ textAlign: "right" }}>Units</th><th style={{ textAlign: "right" }}>Invested</th>
          <th style={{ textAlign: "right" }}>Current Value</th><th style={{ textAlign: "right" }}>P&amp;L</th>
          <th style={{ textAlign: "right" }}>XIRR</th><th>SIP</th>
        </tr></thead>
        <tbody>
          {mockMutualFunds.map(f => (
            <tr key={f.id}>
              <td>
                <div className="td-instrument">
                  <div className="instrument-icon" style={{ background: "var(--sky-light)", color: "#1D4ED8" }}>MF</div>
                  <div><div className="instrument-name">{f.name}</div><div className="instrument-sub">{f.category}</div></div>
                </div>
              </td>
              <td className="td-number">₹{f.nav}</td>
              <td className="td-number">{f.units.toFixed(1)}</td>
              <td className="td-number">{formatINR(f.invested)}</td>
              <td className="td-number">{formatINR(f.currentValue)}</td>
              <td className={`td-number ${f.pnl >= 0 ? "td-gain" : "td-loss"}`}>{formatPnL(f.pnl)}</td>
              <td className="td-number td-gain">{f.xirr}%</td>
              <td><span className={f.isSIP ? "badge badge-teal" : "badge badge-neutral"}>{f.isSIP ? `SIP ₹${(f.sipAmount/1000).toFixed(0)}K` : "Lump Sum"}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StocksTable() {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead><tr>
          <th>Stock</th><th style={{ textAlign: "right" }}>Qty</th>
          <th style={{ textAlign: "right" }}>Avg Buy</th><th style={{ textAlign: "right" }}>CMP</th>
          <th style={{ textAlign: "right" }}>Invested</th><th style={{ textAlign: "right" }}>Current</th>
          <th style={{ textAlign: "right" }}>P&amp;L</th><th style={{ textAlign: "right" }}>52W</th>
        </tr></thead>
        <tbody>
          {mockStocks.map(s => (
            <tr key={s.id}>
              <td>
                <div className="td-instrument">
                  <div className="instrument-icon" style={{ background: "var(--teal-light)", color: "var(--teal-dark)" }}>{s.ticker.slice(0,2)}</div>
                  <div><div className="instrument-name">{s.name}</div><div className="instrument-sub">{s.exchange} · {s.sector}</div></div>
                </div>
              </td>
              <td className="td-number">{s.qty}</td>
              <td className="td-number">₹{s.avgBuy.toLocaleString("en-IN")}</td>
              <td className="td-number">₹{s.cmp.toLocaleString("en-IN")}</td>
              <td className="td-number">{formatINR(s.invested)}</td>
              <td className="td-number">{formatINR(s.currentValue)}</td>
              <td className={`td-number ${s.pnl >= 0 ? "td-gain" : "td-loss"}`}>{formatPnL(s.pnl)} ({formatPct(s.pnlPct)})</td>
              <td className="td-number" style={{ fontSize: 11, color: "var(--ink-40)" }}>₹{s.low52w.toLocaleString("en-IN")} – ₹{s.high52w.toLocaleString("en-IN")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FDTable() {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead><tr>
          <th>Bank / Issuer</th><th style={{ textAlign: "right" }}>Principal</th>
          <th style={{ textAlign: "right" }}>Rate</th><th>Maturity Date</th>
          <th style={{ textAlign: "right" }}>Maturity Value</th><th style={{ textAlign: "right" }}>Current Value</th>
        </tr></thead>
        <tbody>
          {mockFDs.map(fd => (
            <tr key={fd.id}>
              <td>
                <div className="td-instrument">
                  <div className="instrument-icon" style={{ background: "var(--gold-light)", color: "#92600A" }}>FD</div>
                  <div><div className="instrument-name">{fd.bank}</div><div className="instrument-sub">Fixed Deposit</div></div>
                </div>
              </td>
              <td className="td-number">{formatINR(fd.principal)}</td>
              <td className="td-number td-gain">{fd.rate}% p.a.</td>
              <td style={{ fontSize: 13 }}>{fd.maturityDate}</td>
              <td className="td-number">{formatINR(fd.maturityValue)}</td>
              <td className="td-number td-gain">{formatINR(fd.currentValue)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GoldTable() {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead><tr>
          <th>Instrument</th><th style={{ textAlign: "right" }}>Units</th>
          <th style={{ textAlign: "right" }}>Avg Buy</th><th style={{ textAlign: "right" }}>CMP</th>
          <th style={{ textAlign: "right" }}>Invested</th><th style={{ textAlign: "right" }}>Current</th><th style={{ textAlign: "right" }}>P&amp;L</th>
        </tr></thead>
        <tbody>
          {mockGold.map(g => (
            <tr key={g.id}>
              <td>
                <div className="td-instrument">
                  <div className="instrument-icon" style={{ background: "#FEF9C3", color: "#854D0E" }}>Au</div>
                  <div><div className="instrument-name">{g.name}</div><div className="instrument-sub">Gold</div></div>
                </div>
              </td>
              <td className="td-number">{g.units}</td>
              <td className="td-number">₹{g.avgBuy.toLocaleString("en-IN")}</td>
              <td className="td-number">₹{g.cmp.toLocaleString("en-IN")}</td>
              <td className="td-number">{formatINR(g.invested)}</td>
              <td className="td-number">{formatINR(g.currentValue)}</td>
              <td className="td-number td-gain">{formatPnL(g.pnl)} ({formatPct(g.pnlPct)})</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CryptoTable() {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead><tr>
          <th>Coin</th><th style={{ textAlign: "right" }}>Qty</th>
          <th style={{ textAlign: "right" }}>Avg Buy</th><th style={{ textAlign: "right" }}>CMP</th>
          <th style={{ textAlign: "right" }}>Invested</th><th style={{ textAlign: "right" }}>Current</th><th style={{ textAlign: "right" }}>P&amp;L</th>
        </tr></thead>
        <tbody>
          {mockCrypto.map(c => (
            <tr key={c.id}>
              <td>
                <div className="td-instrument">
                  <div className="instrument-icon" style={{ background: "var(--violet-light)", color: "#5B3A9E" }}>{c.ticker === "BTC" ? "₿" : "Ξ"}</div>
                  <div><div className="instrument-name">{c.name}</div><div className="instrument-sub">Crypto · {c.qty} {c.ticker}</div></div>
                </div>
              </td>
              <td className="td-number">{c.qty}</td>
              <td className="td-number">{formatINR(c.avgBuy)}</td>
              <td className="td-number">{formatINR(c.cmp)}</td>
              <td className="td-number">{formatINR(c.invested)}</td>
              <td className="td-number">{formatINR(c.currentValue)}</td>
              <td className={`td-number ${c.pnl >= 0 ? "td-gain" : "td-loss"}`}>{formatPnL(c.pnl)} ({formatPct(c.pnlPct)})</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [showAddModal, setShowAddModal] = useState(false);

  const totalValues = [
    mockMutualFunds.reduce((s, f) => s + f.currentValue, 0),
    mockStocks.reduce((s, s2) => s + s2.currentValue, 0),
    mockFDs.reduce((s, f) => s + f.currentValue, 0),
    mockGold.reduce((s, g) => s + g.currentValue, 0),
    mockCrypto.reduce((s, c) => s + c.currentValue, 0),
  ];

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">My Portfolio</h1>
        <p className="page-desc">All your holdings — live prices, P&amp;L, and performance metrics</p>
      </div>

      {/* Summary cards */}
      <div className="metrics-grid stagger" style={{ marginBottom: "var(--space-6)" }}>
        {[
          { label: "Mutual Funds", val: totalValues[0], color: "#3B82F6" },
          { label: "Stocks", val: totalValues[1], color: "#00C9A7" },
          { label: "FD / Bonds", val: totalValues[2], color: "#F5A623" },
          { label: "Gold / ETF", val: totalValues[3], color: "#EAB308" },
        ].map(c => (
          <div key={c.label} className="metric-card" style={{ borderTop: `3px solid ${c.color}` }}>
            <div className="metric-label">{c.label}</div>
            <div className="metric-value" style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xl)" }}>{formatINR(c.val)}</div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "var(--space-5) var(--space-6)", borderBottom: "1px solid var(--ink-10)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div className="tabs">
            {TABS.map((tab, i) => (
              <button key={tab} className={`tab-item${activeTab === i ? " active" : ""}`} onClick={() => setActiveTab(i)}>{tab}</button>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAddModal(true)}>+ Add Holding</button>
        </div>
        <div style={{ padding: "var(--space-5)" }}>
          {activeTab === 0 && <MFTable />}
          {activeTab === 1 && <StocksTable />}
          {activeTab === 2 && <FDTable />}
          {activeTab === 3 && <GoldTable />}
          {activeTab === 4 && <CryptoTable />}
        </div>
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title={`Add Holding to ${TABS[activeTab]}`}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">{activeTab === 0 ? "Fund Name" : activeTab === 1 ? "Stock Name" : activeTab === 2 ? "Bank Name" : "Instrument Name"}</label>
            <input className="form-input" placeholder="Enter details..." />
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Investment (₹)</label>
              <input className="form-input" type="number" placeholder="10000" />
            </div>
            <div className="form-group">
              <label className="form-label">Date of Purchase</label>
              <input className="form-input" type="date" />
            </div>
          </div>
          <button className="btn btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={() => setShowAddModal(false)}>Add Holding</button>
        </div>
      </Modal>
    </div>
  );
}
