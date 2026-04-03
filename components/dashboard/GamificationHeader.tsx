"use client";
import React from "react";
import { motion } from "framer-motion";
import { BadgeId, calculateLevel, getXpToNextLevel, initialGamification } from "@/lib/gamification";

export function GamificationHeader() {
  const g = initialGamification; // In real app, this would be from a context or DB
  const { nextLevel, remaining, target } = getXpToNextLevel(g.totalXp);
  const progress = ((target - remaining) / target) * 100;

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 16, padding: "8px 16px",
      background: "var(--surface)", border: "1.5px solid var(--ink-05)",
      borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-sm)",
      marginBottom: 24, overflow: "hidden", position: "relative"
    }}>
      {/* Level Info */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <div style={{
          width: 44, height: 44, borderRadius: "12px", background: "var(--teal-light)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
          boxShadow: "0 4px 12px rgba(0,201,167,0.15)"
        }}>
          {g.currentLevel.split(" ")[0]}
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>{g.currentLevel.split(" ").slice(1).join(" ")}</div>
          <div style={{ fontSize: 11, color: "var(--ink-40)", display: "flex", alignItems: "center", gap: 4 }}>
            Level {Math.floor(g.totalXp / 100)} <span style={{ color: "var(--ink-10)" }}>|</span> {g.totalXp} XP
          </div>
        </div>
      </div>

      {/* XP Bar */}
      <div style={{ flex: 1, minWidth: 100 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 600, color: "var(--ink-40)", marginBottom: 4 }}>
          <span>NEXT: {nextLevel.toUpperCase()}</span>
          <span>{target - remaining} / {target} XP</span>
        </div>
        <div style={{ height: 6, background: "var(--surface-2)", borderRadius: 3, overflow: "hidden" }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            style={{ height: "100%", background: "var(--teal)", borderRadius: 3 }}
          />
        </div>
      </div>

      <div style={{ width: 1, height: 24, background: "var(--ink-05)" }} />

      {/* Streak */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <div style={{ fontSize: 20 }}>🔥</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink)" }}>{g.currentStreakMonths} Month Streak</div>
          <div style={{ fontSize: 11, color: "var(--ink-40)" }}>Best: {g.bestStreakMonths}m</div>
        </div>
      </div>

      <div style={{ width: 1, height: 24, background: "var(--ink-05)" }} />

      {/* Recent Badge */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
        <div style={{ 
          padding: "4px 8px", borderRadius: 99, background: "var(--gold-light)", 
          border: "1px solid var(--gold)", color: "var(--gold-dark)", fontSize: 11, fontWeight: 700,
          display: "flex", alignItems: "center", gap: 4
        }}>
          <span>🚀</span> First Steps
        </div>
      </div>
    </div>
  );
}
