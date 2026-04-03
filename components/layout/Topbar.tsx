"use client";
import { useState } from "react";
import { isMarketOpen } from "@/lib/formatters";
import { Modal } from "@/components/shared/Modal";
import { useBeginnerMode } from "@/context/BeginnerModeContext";
import { ToggleLeft, ToggleRight, Info } from "lucide-react";

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  const marketOpen = isMarketOpen();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const { isBeginnerMode, setBeginnerMode } = useBeginnerMode();

  return (
    <header className="topbar">
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div className="topbar-title" style={{ fontSize: "16px", fontWeight: 700, color: "var(--ink)" }}>{title}</div>
        {subtitle && <div className="topbar-subtitle" style={{ fontSize: "12px", color: "var(--ink-40)" }}>{subtitle}</div>}
      </div>
      
      <div className="topbar-actions" style={{ display: "flex", alignItems: "center", gap: "16px", marginLeft: "auto" }}>
        {/* Beginner Mode Toggle */}
        <div 
          className="beginner-toggle"
          onClick={() => setBeginnerMode(!isBeginnerMode)}
          style={{ 
            display: "flex", alignItems: "center", gap: "8px", 
            padding: "4px 12px", background: isBeginnerMode ? "var(--teal-light)" : "var(--surface-2)",
            borderRadius: "var(--radius-full)", border: `1px solid ${isBeginnerMode ? 'var(--teal-glow)' : 'var(--ink-10)'}`,
            cursor: "pointer", transition: "all 0.2s"
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, color: isBeginnerMode ? "var(--teal-dark)" : "var(--ink-40)" }}>
            {isBeginnerMode ? "Beginner" : "Expert"}
          </div>
          {isBeginnerMode ? <ToggleRight size={20} color="var(--teal)" /> : <ToggleLeft size={20} color="var(--ink-20)" />}
        </div>

        <div className="topbar-search">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" style={{ color: "var(--ink-20)", flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8"/><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35"/>
          </svg>
          <input type="text" placeholder="Search stocks, MFs…" />
        </div>

        <div
          className="notif-btn"
          style={{ width: 38, height: 38, borderRadius: "12px", background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative", border: "1px solid var(--ink-10)" }}
          onClick={() => setShowNotifModal(true)}
        >
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>
          </svg>
          <div className="notif-dot" style={{ position: "absolute", top: 8, right: 8, width: 8, height: 8, background: "var(--coral)", borderRadius: "50%", border: "2px solid var(--surface)" }} />
        </div>

        <div
          style={{
            display: "flex", alignItems: "center", gap: "8px",
            padding: "6px 14px", borderRadius: "var(--radius-full)",
            background: marketOpen ? "var(--teal-light)" : "var(--ink-05)",
            border: "1px solid var(--ink-10)",
            fontSize: "12px", fontWeight: 600,
            color: marketOpen ? "var(--teal-dark)" : "var(--ink-40)",
          }}
        >
          <span style={{
            width: 6, height: 6, borderRadius: "50%",
            background: marketOpen ? "var(--teal)" : "var(--ink-20)",
            display: "inline-block",
            animation: marketOpen ? "pulse 2s infinite" : "none",
          }} />
          Market {marketOpen ? "Open" : "Closed"}
        </div>
        
        <button className="btn btn-primary" style={{ height: "38px", borderRadius: "12px", padding: "0 16px" }} onClick={() => setShowAddModal(true)}>+ Add Investment</button>
      </div>

      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Investment">
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="form-group">
            <label className="form-label">Instrument Name</label>
            <input className="form-input" placeholder="e.g. HDFC Bank, Mirae Asset Large Cap" />
          </div>
          <div className="form-group">
            <label className="form-label">Investment Type</label>
            <select className="form-select">
              <option>Mutual Fund</option>
              <option>Stock</option>
              <option>Fixed Deposit</option>
              <option>Gold</option>
              <option>Crypto</option>
            </select>
          </div>
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input className="form-input" type="number" placeholder="5000" />
            </div>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
          </div>
          <button className="btn btn-primary" style={{ width: "100%", marginTop: 8 }} onClick={() => setShowAddModal(false)}>Add to Portfolio</button>
        </div>
      </Modal>

      <Modal isOpen={showNotifModal} onClose={() => setShowNotifModal(false)} title="Recent Notifications">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="alert alert-warning" style={{ padding: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>⚠️ Goal at risk</div>
            <div style={{ fontSize: 12 }}>Your "Home Down Payment" goal is 15% behind schedule.</div>
          </div>
          <div className="alert alert-info" style={{ padding: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>📈 Market Insight</div>
            <div style={{ fontSize: 12 }}>Nifty 50 touched a new all-time high today.</div>
          </div>
          <div className="alert alert-success" style={{ padding: 12 }}>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>✅ SIP Executed</div>
            <div style={{ fontSize: 12 }}>Your SIP in Quant ELSS of ₹5,000 was successful.</div>
          </div>
        </div>
      </Modal>
    </header>
  );
}
