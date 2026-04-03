import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { getGreeting } from "@/lib/formatters";

const PAGE_META: Record<string, { title: string; subtitle?: string }> = {
  "/dashboard":              { title: `${getGreeting()}, Priya 👋`, subtitle: "Thursday, 3 April 2026 · Market Open" },
  "/dashboard/chat":         { title: "AI Financial Advisor", subtitle: "Powered by Gemini 1.5 Pro" },
  "/dashboard/portfolio":    { title: "My Portfolio", subtitle: "All your holdings in one place" },
  "/dashboard/goals":        { title: "Financial Goals", subtitle: "Track your wealth creation journey" },
  "/dashboard/watchlist":    { title: "Watchlist", subtitle: "Assets you're tracking" },
  "/dashboard/calculators":  { title: "Investment Calculators", subtitle: "Plan your financial future" },
  "/dashboard/tax":          { title: "Tax Planner", subtitle: "FY 2025–26 Tax Overview" },
  "/dashboard/alerts":       { title: "Alerts & Notifications", subtitle: "Stay on top of your portfolio" },
  "/dashboard/settings":     { title: "Profile & Settings", subtitle: "Manage your financial profile" },
  "/dashboard/education":    { title: "Learn & Grow", subtitle: "Financial education for every level" },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <Topbar title={`${getGreeting()}, Priya 👋`} subtitle="Thursday, 3 April 2026" />
        {children}
        {/* SEBI Disclaimer — mandatory on all dashboard pages */}
        <div style={{ padding: "0 var(--space-8) var(--space-8)" }}>
          <div style={{
            padding: "var(--space-4) var(--space-5)",
            background: "var(--surface-2)",
            borderRadius: "var(--radius-xl)",
            border: "1px solid var(--ink-10)",
          }}>
            <p style={{ fontSize: "11px", color: "var(--ink-20)", lineHeight: 1.6 }}>
              ⚠️ <strong>Disclaimer:</strong> WealthWise AI provides informational content only and is not a SEBI-registered investment advisor.
              All data is for educational purposes. Please consult a qualified financial advisor before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
