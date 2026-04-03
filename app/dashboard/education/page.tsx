"use client";
import { useState } from "react";
import { Modal } from "@/components/shared/Modal";

export default function EducationPage() {
  const [readingArticle, setReadingArticle] = useState<typeof articles[0] | null>(null);

  const articles = [
    {
      id: 1, emoji: "💰", category: "Basics", readTime: "5 min",
      title: "What is SIP and how does it work?",
      desc: "SIP (Systematic Investment Plan) lets you invest a fixed amount regularly — weekly, monthly, or quarterly — in a mutual fund. Learn how compounding turns small investments into large wealth.",
      content: "Systematic Investment Plan (SIP) is a method of investing in mutual funds where an investor contributes a fixed amount at regular intervals (monthly, quarterly, etc.). This approach instills financial discipline and takes advantage of market volatility through Rupee Cost Averaging. Over the long term, the power of compounding can transform these small regular contributions into a substantial wealth corpus.",
      tags: ["Beginner", "Mutual Funds", "SIP"],
    },
    {
      id: 2, emoji: "⚖️", category: "Comparison", readTime: "7 min",
      title: "Mutual Funds vs FD vs Stocks — which is better?",
      desc: "A side-by-side comparison of the three most popular investment options in India. Learn the risk, return, liquidity, and tax implications of each.",
      content: "When choosing between Mutual Funds, FDs, and Stocks, it's essential to consider your risk tolerance and goals. FDs offer safety but lower returns. Stocks offer high growth potential but come with significant risk. Mutual Funds provide a balanced approach by diversifying your investment across multiple assets, managed by professionals.",
      tags: ["Beginner", "Stocks", "FD"],
    },
    {
      id: 3, emoji: "📊", category: "Risk", readTime: "6 min",
      title: "Understanding risk: Conservative vs Aggressive investing",
      desc: "Why does risk matter? How do you know what risk type you are? This guide breaks down risk profiles with real examples for Indian investors.",
      content: "Risk in investing is the possibility of losing some or all of your original investment. A conservative investor prioritizes capital preservation, while an aggressive investor aims for maximum growth, accepting higher volatility. Determining your risk profile is the first step in building a resilient portfolio.",
      tags: ["Risk", "Portfolio", "Beginner"],
    },
    {
      id: 4, emoji: "🥇", category: "Asset Class", readTime: "4 min",
      title: "What is Gold as an investment?",
      desc: "Gold has been a safe haven for Indian investors for centuries. Learn about Sovereign Gold Bonds, Gold ETFs, and physical gold — and when to use each.",
      content: "Gold serves as a hedge against inflation and currency fluctuations. In India, investors can choose between physical gold, Gold ETFs, or Sovereign Gold Bonds (SGBs). SGBs are often recommended for long-term investors due to the additional 2.5% annual interest they provide.",
      tags: ["Gold", "ETF", "Beginner"],
    },
    {
      id: 5, emoji: "📈", category: "Analytics", readTime: "8 min",
      title: "How to read your portfolio P&L",
      desc: "Understand the difference between unrealised and realised gains, XIRR vs absolute returns, and how to interpret your portfolio dashboard numbers.",
      content: "Portfolio P&L includes both realized and unrealized gains. Realized gains occur after selling an asset, while unrealized gains reflect the current value of holdings you still own. XIRR is the most accurate measure for SIP returns, as it accounts for the timing of cash flows.",
      tags: ["Portfolio", "Experienced", "P&L"],
    },
    {
      id: 6, emoji: "🏛️", category: "Tax", readTime: "10 min",
      title: "Understanding capital gains tax in India",
      desc: "LTCG, STCG, ELSS — this guide explains India's capital gains tax rules for equity, mutual funds, gold, and fixed deposits in plain language.",
      content: "Capital Gains Tax applies when you sell assets at a profit. LTCG on equity over ₹1 lakh is taxed at 10%. STCG on equity sold within a year is taxed at 15%. Understanding these rules helps in optimizing your after-tax returns.",
      tags: ["Tax", "LTCG", "STCG"],
    },
  ];

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Learn & Grow</h1>
        <p className="page-desc">Financial education for every level of investor — from first-time SIP to portfolio rebalancing.</p>
      </div>

      {/* Featured tip */}
      <div className="card" style={{ border: "1.5px solid var(--teal-light)", background: "linear-gradient(135deg, rgba(0,201,167,0.05) 0%, var(--surface) 100%)", marginBottom: "var(--space-6)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginBottom: "var(--space-3)" }}>
          <span style={{ fontSize: 10, fontWeight: 700, color: "var(--teal-dark)", textTransform: "uppercase", letterSpacing: "0.08em" }}>💡 Contextual Tip for Beginners</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: "var(--space-2)" }}>Did you know? Your ELSS investment also saves tax!</div>
        <div style={{ fontSize: 14, color: "var(--ink-60)", lineHeight: 1.7 }}>
          The Quant ELSS fund in your portfolio gives you both market-linked returns AND a Section 80C tax deduction of up to ₹1.5L. That&apos;s like getting a guaranteed 30% return on your investment (in the 30% tax bracket) before the market even moves.
        </div>
        <a href="/dashboard/tax" style={{ display: "inline-block", marginTop: "var(--space-4)", color: "var(--teal-dark)", fontSize: 13, fontWeight: 600 }}>View Tax Planner →</a>
      </div>

      {/* Articles grid */}
      <div className="grid-auto">
        {articles.map(article => (
          <div key={article.id} className="card card-hover" style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "var(--space-4)" }}>
              <div style={{ width: 48, height: 48, borderRadius: "var(--radius-xl)", background: "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{article.emoji}</div>
              <span style={{ fontSize: 11, color: "var(--ink-40)", fontWeight: 500 }}>📖 {article.readTime} read</span>
            </div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "var(--teal-dark)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "var(--space-2)" }}>{article.category}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--ink)", marginBottom: "var(--space-3)", lineHeight: 1.4 }}>{article.title}</div>
            <div style={{ fontSize: 13, color: "var(--ink-40)", lineHeight: 1.7, flex: 1, marginBottom: "var(--space-4)" }}>{article.desc}</div>
            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginBottom: "var(--space-4)" }}>
              {article.tags.map(tag => <span key={tag} className="badge badge-neutral">{tag}</span>)}
            </div>
            <button className="btn btn-secondary btn-sm" style={{ width: "100%" }} onClick={() => setReadingArticle(article)}>Read Article →</button>
          </div>
        ))}
      </div>

      {/* Glossary */}
      <div className="card" style={{ marginTop: "var(--space-6)" }}>
        <div className="card-title" style={{ marginBottom: "var(--space-5)" }}>📖 Financial Glossary</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-4)" }}>
          {[
            ["SIP", "Systematic Investment Plan — regular fixed-amount investment into mutual funds."],
            ["NAV", "Net Asset Value — price per unit of a mutual fund."],
            ["XIRR", "Extended Internal Rate of Return — annualised return for irregular cash flows."],
            ["ELSS", "Equity Linked Savings Scheme — tax-saving mutual fund under Section 80C."],
            ["LTCG", "Long-Term Capital Gains — profit from selling equity held > 1 year (taxed at 10% above ₹1L)."],
            ["STCG", "Short-Term Capital Gains — profit from equity held < 1 year (taxed at 15%)."],
            ["NSE/BSE", "National/Bombay Stock Exchange — India's primary stock markets."],
            ["ETF", "Exchange Traded Fund — a fund traded on stock exchanges like a stock."],
          ].map(([term, def]) => (
            <div key={term as string} style={{ padding: "var(--space-4)", background: "var(--surface-2)", borderRadius: "var(--radius-lg)" }}>
              <div style={{ fontWeight: 700, color: "var(--teal-dark)", marginBottom: 4 }}>{term}</div>
              <div style={{ fontSize: 13, color: "var(--ink-60)", lineHeight: 1.6 }}>{def}</div>
            </div>
          ))}
        </div>
      </div>

      <Modal isOpen={!!readingArticle} onClose={() => setReadingArticle(null)} title={readingArticle?.title || "Article"}>
        {readingArticle && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="badge badge-teal" style={{ width: "fit-content" }}>{readingArticle.category}</div>
            <div style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
              {readingArticle.content}
            </div>
            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", marginTop: 8 }}>
              {readingArticle.tags.map(tag => <span key={tag} className="badge badge-neutral">{tag}</span>)}
            </div>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => setReadingArticle(null)}>Finish Reading</button>
          </div>
        )}
      </Modal>
    </div>
  );
}
