export const mockUser = {
  name: "Priya Kumar",
  initials: "PK",
  age: 28,
  city: "Hyderabad",
  occupation: "Software Engineer",
  monthlyIncome: 120000,
  monthlyExpenses: 45000,
  riskProfile: "Moderate" as const,
  userType: "Experienced" as const,
};

export const mockPortfolioSummary = {
  totalValue: 2840000,
  totalInvested: 2630000,
  allTimePnL: 210000,
  allTimePnLPct: 8.0,
  todayPnL: 12340,
  todayPnLPct: 0.44,
  monthlySIP: 25000,
  sipNextDate: "5 Apr",
  activeGoals: 3,
};

export const mockMutualFunds = [
  { id: 1, name: "Mirae Asset Large Cap Fund", category: "Large Cap", nav: 98.45, units: 326.0, invested: 320000, currentValue: 384000, pnl: 64000, pnlPct: 20.0, isSIP: true, sipAmount: 8000, xirr: 18.2 },
  { id: 2, name: "Axis Bluechip Fund", category: "Large Cap", nav: 52.3, units: 574.1, invested: 200000, currentValue: 248000, pnl: 48000, pnlPct: 24.0, isSIP: true, sipAmount: 5000, xirr: 21.6 },
  { id: 3, name: "Parag Parikh Flexi Cap", category: "Flexi Cap", nav: 76.8, units: 390.6, invested: 250000, currentValue: 300000, pnl: 50000, pnlPct: 20.0, isSIP: false, sipAmount: 0, xirr: 19.8 },
  { id: 4, name: "Quant ELSS Tax Saver", category: "ELSS", nav: 312.5, units: 192.0, invested: 150000, currentValue: 170000, pnl: 20000, pnlPct: 13.3, isSIP: true, sipAmount: 5000, xirr: 14.1 },
];

export const mockStocks = [
  { id: 1, name: "Reliance Industries", ticker: "RELIANCE", exchange: "NSE", qty: 50, avgBuy: 2800, cmp: 3050, invested: 140000, currentValue: 152500, pnl: 12500, pnlPct: 8.9, high52w: 3217, low52w: 2220, sector: "Energy" },
  { id: 2, name: "HDFC Bank", ticker: "HDFCBANK", exchange: "NSE", qty: 80, avgBuy: 1620, cmp: 1724, invested: 129600, currentValue: 137920, pnl: 8320, pnlPct: 6.4, high52w: 1880, low52w: 1363, sector: "Banking" },
  { id: 3, name: "Infosys", ticker: "INFY", exchange: "NSE", qty: 100, avgBuy: 1480, cmp: 1398, invested: 148000, currentValue: 139800, pnl: -8200, pnlPct: -5.5, high52w: 1953, low52w: 1358, sector: "IT" },
  { id: 4, name: "Tata Motors", ticker: "TATAMOTORS", exchange: "NSE", qty: 200, avgBuy: 780, cmp: 912, invested: 156000, currentValue: 182400, pnl: 26400, pnlPct: 16.9, high52w: 1179, low52w: 644, sector: "Auto" },
];

export const mockFDs = [
  { id: 1, bank: "SBI", principal: 500000, rate: 7.0, startDate: "2024-06-01", maturityDate: "2027-06-01", maturityValue: 618500, currentValue: 535000 },
  { id: 2, bank: "HDFC Bank", principal: 200000, rate: 7.25, startDate: "2025-01-15", maturityDate: "2027-01-15", maturityValue: 231200, currentValue: 204000 },
];

export const mockGold = [
  { id: 1, name: "Sovereign Gold Bond", units: 50, avgBuy: 7000, cmp: 7640, invested: 350000, currentValue: 382000, pnl: 32000, pnlPct: 9.1 },
  { id: 2, name: "Nippon India Gold ETF", units: 80, avgBuy: 520, cmp: 568, invested: 41600, currentValue: 45440, pnl: 3840, pnlPct: 9.2 },
];

export const mockCrypto = [
  { id: 1, name: "Bitcoin", ticker: "BTC", qty: 0.02, avgBuy: 6000000, cmp: 4920000, invested: 120000, currentValue: 98400, pnl: -21600, pnlPct: -18.0 },
  { id: 2, name: "Ethereum", ticker: "ETH", qty: 0.5, avgBuy: 280000, cmp: 248000, invested: 140000, currentValue: 124000, pnl: -16000, pnlPct: -11.4 },
];

export const mockGoals = [
  { id: 1, name: "Home Purchase", emoji: "🏠", targetAmount: 2000000, currentCorpus: 1240000, targetDate: "Dec 2028", monthlySIP: 15000, status: "OnTrack" as const, pct: 62 },
  { id: 2, name: "Child Education", emoji: "🎓", targetAmount: 1000000, currentCorpus: 280000, targetDate: "Jun 2032", monthlySIP: 5000, status: "OnTrack" as const, pct: 28 },
  { id: 3, name: "Retirement Fund", emoji: "🌴", targetAmount: 20000000, currentCorpus: 350000, targetDate: "Jan 2050", monthlySIP: 5000, status: "AtRisk" as const, pct: 1.75 },
];

export const mockAlerts = [
  { id: 1, type: "rebalancing", title: "Portfolio Rebalancing Required", message: "Your Crypto allocation has drifted to 6.9% vs target 5%. Consider selling ₹18,000 worth of crypto.", date: "Today, 9:14 AM", isRead: false, severity: "warning" as const },
  { id: 2, type: "goal", title: "Retirement Goal At Risk", message: "At current savings rate, you'll reach only ₹85L by 2050 vs your target of ₹2Cr. Increase monthly SIP by ₹8,000.", date: "Today, 8:00 AM", isRead: false, severity: "danger" as const },
  { id: 3, type: "tax", title: "80C Limit Approaching", message: "You've used ₹65,000 of your ₹1,50,000 Section 80C limit. Invest ₹85,000 more before March 31.", date: "Yesterday", isRead: true, severity: "info" as const },
  { id: 4, type: "sip", title: "SIP Execution Reminder", message: "Your SIP of ₹25,000 is scheduled for April 5. Ensure sufficient balance in your bank account.", date: "Yesterday", isRead: true, severity: "info" as const },
  { id: 5, type: "milestone", title: "Home Goal — 50% Milestone! 🎉", message: "Congratulations! You've crossed 50% of your Home Purchase goal. Keep it up!", date: "2 days ago", isRead: true, severity: "success" as const },
];

export const mockWatchlist = [
  { id: 1, name: "Nifty 50 Index Fund", type: "MF", price: 245.6, change: 1.2, changePct: 0.49, alert: null },
  { id: 2, name: "TCS", type: "Stock", price: 3842, change: -28, changePct: -0.72, alert: 4000 },
  { id: 3, name: "Bajaj Finance", type: "Stock", price: 6920, change: 145, changePct: 2.14, alert: null },
  { id: 4, name: "Ethereum (ETH)", type: "Crypto", price: 248000, change: -3200, changePct: -1.27, alert: 300000 },
  { id: 5, name: "Motilal Oswal Nasdaq 100", type: "ETF", price: 112.4, change: 0.8, changePct: 0.72, alert: null },
];

export const mockPortfolioHistory = {
  "1W": [
    { date: "27 Mar", value: 2760000 }, { date: "28 Mar", value: 2780000 }, { date: "31 Mar", value: 2800000 },
    { date: "1 Apr", value: 2820000 }, { date: "2 Apr", value: 2810000 }, { date: "3 Apr", value: 2840000 },
  ],
  "1M": [
    { date: "3 Mar", value: 2620000 }, { date: "10 Mar", value: 2680000 }, { date: "17 Mar", value: 2710000 },
    { date: "24 Mar", value: 2760000 }, { date: "31 Mar", value: 2800000 }, { date: "3 Apr", value: 2840000 },
  ],
  "3M": [
    { date: "Jan", value: 2450000 }, { date: "Feb", value: 2530000 }, { date: "Mar", value: 2720000 }, { date: "Apr", value: 2840000 },
  ],
  "6M": [
    { date: "Oct", value: 2200000 }, { date: "Nov", value: 2300000 }, { date: "Dec", value: 2380000 },
    { date: "Jan", value: 2450000 }, { date: "Feb", value: 2530000 }, { date: "Mar", value: 2720000 }, { date: "Apr", value: 2840000 },
  ],
  "1Y": [
    { date: "Apr'25", value: 2000000 }, { date: "Jun'25", value: 2150000 }, { date: "Aug'25", value: 2280000 },
    { date: "Oct'25", value: 2200000 }, { date: "Dec'25", value: 2380000 }, { date: "Feb'26", value: 2530000 }, { date: "Apr'26", value: 2840000 },
  ],
  "All": [
    { date: "Jan'24", value: 1200000 }, { date: "Apr'24", value: 1520000 }, { date: "Jul'24", value: 1750000 },
    { date: "Oct'24", value: 1920000 }, { date: "Jan'25", value: 2000000 }, { date: "Jul'25", value: 2280000 }, { date: "Apr'26", value: 2840000 },
  ],
};

export const mockAllocation = [
  { name: "Mutual Funds", pct: 40, value: 1136000, color: "#3B82F6" },
  { name: "Stocks",       pct: 25, value: 710000,  color: "#00C9A7" },
  { name: "Fixed Deposits", pct: 18, value: 511200, color: "#F5A623" },
  { name: "Gold / ETF",   pct: 10, value: 284000,  color: "#EAB308" },
  { name: "Crypto",       pct: 7,  value: 198800,  color: "#7C5CBF" },
];

export const mockRecommendation = [
  { assetClass: "Mutual Funds", recommended: 45, actual: 40, color: "#3B82F6" },
  { assetClass: "Stocks",       recommended: 25, actual: 25, color: "#00C9A7" },
  { assetClass: "FD / Bonds",   recommended: 15, actual: 18, color: "#F5A623" },
  { assetClass: "Gold / ETF",   recommended: 10, actual: 10, color: "#EAB308" },
  { assetClass: "Crypto",       recommended: 5,  actual: 7,  color: "#7C5CBF" },
];
