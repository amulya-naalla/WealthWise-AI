"use client";
import React from "react";
import { motion } from "framer-motion";
import { BadgeId, initialGamification } from "@/lib/gamification";

export default function AchievementsPage() {
  const g = initialGamification;

  const ALL_BADGES = [
    { id: BadgeId.FIRST_STEPS, emoji: "🚀", name: "First Steps", desc: "Complete onboarding" },
    { id: BadgeId.GOAL_SETTER, emoji: "🎯", name: "Goal Setter", desc: "Set your first financial goal" },
    { id: BadgeId.TRIPLE_VISION, emoji: "🎯🎯🎯", name: "Triple Vision", desc: "Set 3 financial goals" },
    { id: BadgeId.GOAL_CRUSHER, emoji: "🏆", name: "Goal Crusher", desc: "Achieve your first 100% goal" },
    { id: BadgeId.SIP_STREAK_1M, emoji: "🔥", name: "SIP Streak: 1M", desc: "1 consecutive month of SIP" },
    { id: BadgeId.SIP_STREAK_3M, emoji: "🔥🔥", name: "SIP Streak: 3M", desc: "3 consecutive months of SIP" },
    { id: BadgeId.SIP_STREAK_6M, emoji: "🔥🔥🔥", name: "SIP Streak: 6M", desc: "6 consecutive months of SIP" },
    { id: BadgeId.RISK_READY, emoji: "🧠", name: "Risk Ready", desc: "Complete the risk assessment quiz" },
    { id: BadgeId.HALF_WAY_THERE, emoji: "💰", name: "Half Way There", desc: "Reach 50% of any financial goal" },
    { id: BadgeId.ALL_IN, emoji: "🌈", name: "All In", desc: "Holdings across all 5 asset classes" },
  ];

  return (
    <div className="page-wrapper animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">My Achievements</h1>
        <p className="page-desc">Track your financial growth milestones, streaks, and badges.</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 32 }}>
        {/* LEFT - Status */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="card" style={{ textAlign: "center", padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>{g.currentLevel.split(" ")[0]}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "var(--ink)" }}>{g.currentLevel.split(" ").slice(1).join(" ")}</div>
            <div style={{ fontSize: 14, color: "var(--ink-40)", marginTop: 4 }}>Level 1 · {g.totalXp} XP Total</div>
            
            <div style={{ marginTop: 32, textAlign: "left" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 600, color: "var(--ink-40)", marginBottom: 8 }}>
                <span>XP PROGRESS</span>
                <span>150 / 200 XP</span>
              </div>
              <div style={{ height: 10, background: "var(--surface-2)", borderRadius: 5, overflow: "hidden" }}>
                <div style={{ width: "75%", height: "100%", background: "var(--teal)" }}></div>
              </div>
            </div>

            <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: "var(--surface-2)", padding: 16, borderRadius: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{g.currentStreakMonths}🔥</div>
                <div style={{ fontSize: 11, color: "var(--ink-40)", marginTop: 4 }}>Current Streak</div>
              </div>
              <div style={{ background: "var(--surface-2)", padding: 16, borderRadius: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{g.bestStreakMonths}🔥</div>
                <div style={{ fontSize: 11, color: "var(--ink-40)", marginTop: 4 }}>Best Streak</div>
              </div>
            </div>
            
            <button className="btn btn-primary" style={{ width: "100%", marginTop: 24 }}>Share Progress Card</button>
          </div>

          <div className="card">
            <div className="card-title" style={{ marginBottom: 16 }}>XP History</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { date: "April 3", msg: "Completed Onboarding", xp: "+100 XP" },
                { date: "April 3", msg: "Set Retirement Goal", xp: "+30 XP" },
                { date: "April 1", msg: "SIP Milestone Heatmap", xp: "+20 XP" },
              ].map((ev, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.msg}</div>
                    <div style={{ fontSize: 11, color: "var(--ink-20)" }}>{ev.date}</div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--teal)" }}>{ev.xp}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT - Badges */}
        <div className="card">
          <div className="card-title" style={{ marginBottom: 24 }}>Badge Wall</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 20 }}>
            {ALL_BADGES.map((b) => {
              const isEarned = g.badgesEarned.includes(b.id);
              return (
                <div key={b.id} style={{ 
                  display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
                  padding: 20, borderRadius: 20, background: isEarned ? "var(--surface-2)" : "transparent",
                  border: isEarned ? "none" : "1.5px dashed var(--ink-05)",
                  opacity: isEarned ? 1 : 0.4
                }}>
                  <div style={{ fontSize: 40, marginBottom: 12, filter: isEarned ? "none" : "grayscale(100%)" }}>{b.emoji}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink)", marginBottom: 4 }}>{b.name}</div>
                  <div style={{ fontSize: 10, color: "var(--ink-40)", lineHeight: 1.4 }}>{b.desc}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
