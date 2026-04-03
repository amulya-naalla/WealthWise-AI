/**
 * WealthWise AI — Financial Formatters
 * All monetary values must use these formatters per the design system.
 */

/** Format a number as INR with lakh/crore shorthand */
export function formatINR(n: number): string {
  if (n >= 10_000_000) return `₹${(n / 10_000_000).toFixed(2)}Cr`;
  if (n >= 100_000)    return `₹${(n / 100_000).toFixed(1)}L`;
  if (n >= 1_000)      return `₹${(n / 1_000).toFixed(1)}K`;
  return `₹${n.toLocaleString("en-IN")}`;
}

/** Format a number as full INR with Indian grouping */
export function formatINRFull(n: number): string {
  return `₹${Math.abs(n).toLocaleString("en-IN")}`;
}

/** Format a percentage with sign */
export function formatPct(n: number, decimals = 2): string {
  const sign = n >= 0 ? "+" : "";
  return `${sign}${n.toFixed(decimals)}%`;
}

/** Format P&L with sign and INR */
export function formatPnL(n: number): string {
  const sign = n >= 0 ? "+" : "-";
  return `${sign}${formatINR(Math.abs(n))}`;
}

/** Get CSS class for gain/loss */
export function gainLossClass(val: number): string {
  return val >= 0 ? "gain" : "loss";
}

/** Format a date as "dd MMM yyyy" */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Get greeting based on hour */
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

/** Check if Indian market is open */
export function isMarketOpen(): boolean {
  const now = new Date();
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = ist.getDay(); // 0 = Sunday, 6 = Saturday
  if (day === 0 || day === 6) return false;
  const h = ist.getHours();
  const m = ist.getMinutes();
  const totalMins = h * 60 + m;
  return totalMins >= 9 * 60 + 15 && totalMins <= 15 * 60 + 30;
}
