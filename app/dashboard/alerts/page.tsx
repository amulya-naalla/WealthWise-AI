"use client";
import { useState } from "react";
import { mockAlerts } from "@/lib/mockData";

const SEVERITY_STYLES = {
  warning: { bg: "var(--gold-light)", border: "#FDE68A", icon: "⚠️", badge: "badge-gold" },
  danger:  { bg: "var(--coral-light)", border: "#FECACA", icon: "🚨", badge: "badge-coral" },
  info:    { bg: "var(--sky-light)", border: "#BFDBFE", icon: "ℹ️", badge: "badge-sky" },
  success: { bg: "var(--teal-light)", border: "#A7F3D0", icon: "🎉", badge: "badge-teal" },
};

export default function AlertsPage() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filtered = filter === "unread" ? alerts.filter(a => !a.isRead) : alerts;
  const unreadCount = alerts.filter(a => !a.isRead).length;

  const markRead = (id: number) => setAlerts(prev => prev.map(a => a.id === id ? { ...a, isRead: true } : a));
  const dismiss = (id: number) => setAlerts(prev => prev.filter(a => a.id !== id));
  const markAllRead = () => setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 className="page-title">
            Alerts & Notifications
            {unreadCount > 0 && <span className="nav-badge" style={{ display: "inline-flex", marginLeft: 12, padding: "2px 8px", fontSize: 12 }}>{unreadCount}</span>}
          </h1>
          <p className="page-desc">Stay on top of portfolio changes, SIPs, and tax deadlines.</p>
        </div>
        <div style={{ display: "flex", gap: "var(--space-2)" }}>
          <div className="tabs">
            <button className={`tab-item${filter === "all" ? " active" : ""}`} onClick={() => setFilter("all")}>All ({alerts.length})</button>
            <button className={`tab-item${filter === "unread" ? " active" : ""}`} onClick={() => setFilter("unread")}>Unread ({unreadCount})</button>
          </div>
          {unreadCount > 0 && <button className="btn btn-secondary btn-sm" onClick={markAllRead}>Mark all read</button>}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon" style={{ fontSize: 32 }}>🔔</div>
          <div className="empty-state-title">No unread alerts</div>
          <div className="empty-state-desc">You're all caught up! We'll notify you when your portfolio needs attention.</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
          {filtered.map(alert => {
            const style = SEVERITY_STYLES[alert.severity];
            return (
              <div key={alert.id} style={{
                padding: "var(--space-5)", borderRadius: "var(--radius-xl)",
                background: alert.isRead ? "var(--surface)" : style.bg,
                border: `1px solid ${alert.isRead ? "var(--ink-10)" : style.border}`,
                boxShadow: alert.isRead ? "var(--shadow-xs)" : "var(--shadow-sm)",
                display: "flex", gap: "var(--space-4)", alignItems: "flex-start",
                opacity: alert.isRead ? 0.7 : 1,
              }}>
                <div style={{ fontSize: 24, flexShrink: 0 }}>{style.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-2)" }}>
                    <div style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>{alert.title}</div>
                    {!alert.isRead && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--coral)", flexShrink: 0 }} />}
                  </div>
                  <div style={{ fontSize: "var(--text-sm)", color: "var(--ink-60)", lineHeight: 1.6 }}>{alert.message}</div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--ink-40)", marginTop: "var(--space-2)" }}>{alert.date}</div>
                </div>
                <div style={{ display: "flex", gap: "var(--space-2)", flexShrink: 0 }}>
                  {!alert.isRead && <button className="btn btn-ghost btn-sm" onClick={() => markRead(alert.id)}>Mark read</button>}
                  <button className="btn btn-ghost btn-sm" onClick={() => dismiss(alert.id)}>Dismiss</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
