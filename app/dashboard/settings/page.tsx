"use client";
import { useState } from "react";
import { Modal } from "@/components/shared/Modal";

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const [riskProfile, setRiskProfile] = useState("Moderate");
  const [userType, setUserType] = useState("Experienced");
  const [income, setIncome] = useState("120000");
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">User Profile</h1>
        <p className="page-desc">Manage your financial identity and investment preferences.</p>
      </div>

      <div className="grid-2">
        {/* Profile */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: "var(--space-5)" }}>👤 Personal Information</div>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", marginBottom: "var(--space-6)" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--teal-light)", color: "var(--teal-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700 }}>PK</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 18 }}>Priya Kumar</div>
              <div style={{ fontSize: 13, color: "var(--ink-40)" }}>priya.kumar@email.com</div>
              <button className="btn btn-ghost btn-sm" style={{ marginTop: 4, paddingLeft: 0 }}>Change photo</button>
            </div>
          </div>
          <div className="grid-2" style={{ gap: "var(--space-4)" }}>
            {[["Full Name", "Priya Kumar"], ["Age", "28"], ["City", "Hyderabad"], ["Occupation", "Software Engineer"]].map(([label, val]) => (
              <div className="form-group" key={label}>
                <label className="form-label">{label}</label>
                <input className="form-input" defaultValue={val} />
              </div>
            ))}
          </div>
          <div className="form-group" style={{ marginTop: "var(--space-4)" }}>
            <label className="form-label">Monthly Income (₹)</label>
            <input 
              className="form-input" 
              type="number" 
              value={income} 
              onChange={(e) => setIncome(e.target.value)} 
              placeholder="Enter monthly income"
            />
          </div>
        </div>

        {/* Risk Profile */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: "var(--space-5)" }}>📊 Investment Profile</div>

          <div style={{ marginBottom: "var(--space-5)" }}>
            <label className="form-label" style={{ marginBottom: "var(--space-3)" }}>Risk Profile</label>
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              {["Conservative", "Moderate", "Aggressive"].map(r => (
                <button key={r} onClick={() => setRiskProfile(r)} style={{
                  flex: 1, padding: "12px 8px", borderRadius: "var(--radius-xl)", fontSize: 13, fontWeight: 500, cursor: "pointer",
                  border: `1.5px solid ${riskProfile === r ? "var(--teal)" : "var(--ink-10)"}`,
                  background: riskProfile === r ? "var(--teal-light)" : "var(--surface-2)",
                  color: riskProfile === r ? "var(--teal-dark)" : "var(--ink-60)",
                  transition: "all 0.2s ease"
                }}>
                  {r === "Conservative" ? "🛡️" : r === "Moderate" ? "⚖️" : "🚀"}<br />{r}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "var(--space-5)" }}>
            <label className="form-label" style={{ marginBottom: "var(--space-3)" }}>User Mode</label>
            <div style={{ display: "flex", gap: "var(--space-3)" }}>
              {["Beginner", "Experienced"].map(u => (
                <button key={u} onClick={() => setUserType(u)} style={{
                  flex: 1, padding: "12px 8px", borderRadius: "var(--radius-xl)", fontSize: 13, fontWeight: 500, cursor: "pointer",
                  border: `1.5px solid ${userType === u ? "var(--sky)" : "var(--ink-10)"}`,
                  background: userType === u ? "var(--sky-light)" : "var(--surface-2)",
                  color: userType === u ? "#1D4ED8" : "var(--ink-60)",
                  transition: "all 0.2s ease"
                }}>
                  {u === "Beginner" ? "🌱" : "⚡"}<br />{u}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: "var(--space-5)" }}>
            <label className="form-label">Monthly Expenses (₹)</label>
            <input className="form-input" type="number" defaultValue="45000" style={{ marginTop: 6 }} />
          </div>

          <div className="card-flat">
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: "var(--space-3)" }}>🔔 Notification Preferences</div>
            {["Portfolio deviation alerts", "SIP execution reminders", "Goal milestone alerts"].map(pref => (
              <div key={pref} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--ink-10)", fontSize: 13 }}>
                <span>{pref}</span>
                <input type="checkbox" defaultChecked style={{ accentColor: "var(--teal)", width: 16, height: 16 }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-6)" }}>
        <button className="btn btn-primary" onClick={handleSave}>
          {saved ? "✓ Saved!" : "Save Changes"}
        </button>
        <button className="btn btn-secondary">Cancel</button>
        <button className="btn btn-danger" style={{ marginLeft: "auto" }} onClick={() => setShowDeleteModal(true)}>Delete Account</button>
      </div>

      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Confirm Deletion">
        <div style={{ padding: "var(--space-2)" }}>
          <p style={{ fontSize: 14, color: "var(--ink-60)", lineHeight: 1.6, marginBottom: 24 }}>
            Are you sure you want to delete your account? This action is <strong style={{ color: "var(--coral)" }}>irreversible</strong> and all your data, holdings, and goals will be permanently removed.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => window.location.href = "/"}>Yes, Delete Everything</button>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowDeleteModal(false)}>No, Keep My Account</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
