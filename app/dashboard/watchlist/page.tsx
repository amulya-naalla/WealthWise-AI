"use client";
import { useState } from "react";
import { formatINR, formatPct } from "@/lib/formatters";
import { mockWatchlist } from "@/lib/mockData";
import { Modal } from "@/components/shared/Modal";

const TYPE_COLORS: Record<string, { bg: string; fg: string; badge: string }> = {
  MF:     { bg: "var(--sky-light)",    fg: "#1D4ED8",          badge: "badge-sky" },
  Stock:  { bg: "var(--teal-light)",   fg: "var(--teal-dark)", badge: "badge-stocks" },
  Crypto: { bg: "var(--violet-light)", fg: "#5B3A9E",          badge: "badge-crypto" },
  ETF:    { bg: "var(--gold-light)",   fg: "#92600A",          badge: "badge-fd" },
};

export default function WatchlistPage() {
  const [items, setItems] = useState(mockWatchlist);
  const [search, setSearch] = useState("");
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  const filtered = items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSetAlert = (name: string) => {
    setSelectedAsset(name);
    setShowAlertModal(true);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 className="page-title">Watchlist</h1>
          <p className="page-desc">Track assets you're interested in — stocks, MFs, ETFs, and crypto.</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleSetAlert("")}>+ Add to Watchlist</button>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "var(--space-5)" }}>
        <div className="input-wrapper">
          <svg className="input-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35"/></svg>
          <input className="form-input" type="text" placeholder="Search stocks, MFs, ETFs, crypto…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Market overview chips */}
      <div style={{ display: "flex", gap: "var(--space-3)", marginBottom: "var(--space-6)", flexWrap: "wrap" }}>
        {[
          { label: "Nifty 50", val: "22,547", change: "+108 (+0.48%)", up: true },
          { label: "Sensex", val: "74,382", change: "+310 (+0.42%)", up: true },
          { label: "Gold", val: "₹7,640/g", change: "+₹52 (+0.68%)", up: true },
          { label: "Bitcoin", val: "₹49.2L", change: "-₹45K (-0.91%)", up: false },
        ].map(m => (
          <div key={m.label} style={{
            padding: "10px 16px", borderRadius: "var(--radius-xl)",
            background: "var(--surface)", border: "1px solid var(--ink-10)",
            boxShadow: "var(--shadow-xs)",
          }}>
            <div style={{ fontSize: 11, color: "var(--ink-40)", marginBottom: 4 }}>{m.label}</div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600 }}>{m.val}</div>
            <div style={{ fontSize: 11, color: m.up ? "var(--teal)" : "var(--coral)", marginTop: 2 }}>{m.change}</div>
          </div>
        ))}
      </div>

      {/* Watchlist table */}
      {filtered.length > 0 ? (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="data-table">
            <thead><tr>
              <th>Asset</th><th>Type</th>
              <th style={{ textAlign: "right" }}>Price</th>
              <th style={{ textAlign: "right" }}>24h Change</th>
              <th style={{ textAlign: "right" }}>Alert Price</th>
              <th style={{ textAlign: "right" }}>Actions</th>
            </tr></thead>
            <tbody>
              {filtered.map(item => {
                const tc = TYPE_COLORS[item.type] || TYPE_COLORS.Stock;
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="td-instrument">
                        <div className="instrument-icon" style={{ background: tc.bg, color: tc.fg }}>
                          {item.type === "Crypto" ? "₿" : item.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div><div className="instrument-name">{item.name}</div></div>
                      </div>
                    </td>
                    <td><span className={`badge ${tc.badge}`}>{item.type}</span></td>
                    <td className="td-number" style={{ fontFamily: "var(--font-mono)" }}>
                      {item.price >= 100000 ? formatINR(item.price) : `₹${item.price.toLocaleString("en-IN")}`}
                    </td>
                    <td className={`td-number ${item.changePct >= 0 ? "td-gain" : "td-loss"}`}>
                      {item.changePct >= 0 ? "+" : ""}{item.changePct.toFixed(2)}%
                    </td>
                    <td className="td-number">
                      {item.alert
                        ? <span style={{ color: "var(--gold)", fontFamily: "var(--font-mono)" }}>₹{item.alert.toLocaleString("en-IN")}</span>
                        : <span style={{ color: "var(--ink-20)" }}>—</span>
                      }
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div style={{ display: "flex", gap: "var(--space-2)", justifyContent: "flex-end" }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => handleSetAlert(item.name)}>Set Alert</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setItems(prev => prev.filter(i => i.id !== item.id))}>Remove</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">👁️</div>
          <div className="empty-state-title">No assets found</div>
          <div className="empty-state-desc">Try a different search or add new assets to your watchlist.</div>
          <button className="btn btn-primary">+ Add First Asset</button>
        </div>
      )}

      <Modal isOpen={showAlertModal} onClose={() => setShowAlertModal(false)} title={`Set Alert - ${selectedAsset || 'New Asset'}`}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Alert Type</label>
            <select className="form-select">
              <option>Price goes above</option>
              <option>Price goes below</option>
              <option>Daily change reaches %</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Alert Condition (₹)</label>
            <input className="form-input" type="number" placeholder="Enter target amount" />
          </div>
          <div className="form-group">
            <label className="form-label">How to notify?</label>
            <div style={{ display: "flex", gap: 12 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><input type="checkbox" defaultChecked /> Push</label>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><input type="checkbox" /> Email</label>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}><input type="checkbox" /> WhatsApp</label>
            </div>
          </div>
          <button 
             className="btn btn-primary" 
             style={{ width: "100%", marginTop: 8 }} 
             onClick={() => {
               alert(`Notification: Alert set for ${selectedAsset}! You will be notified via Push.`);
               setShowAlertModal(false);
             }}
          >
            Create Alert
          </button>
        </div>
      </Modal>
    </div>
  );
}
