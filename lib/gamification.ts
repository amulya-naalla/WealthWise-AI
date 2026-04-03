// Mocking Prisma for the UI to load without the library
export const EventType = {
  XP_EARNED: "XP_EARNED",
  BADGE_UNLOCKED: "BADGE_UNLOCKED",
  STREAK_UPDATED: "STREAK_UPDATED",
  LEVEL_UP: "LEVEL_UP",
};

export enum BadgeId {
  FIRST_STEPS = "first_steps",
  GOAL_SETTER = "goal_setter",
  TRIPLE_VISION = "triple_vision",
  GOAL_CRUSHER = "goal_crusher",
  SIP_STREAK_1M = "sip_streak_1m",
  SIP_STREAK_3M = "sip_streak_3m",
  SIP_STREAK_6M = "sip_streak_6m",
  RISK_READY = "risk_ready",
  HALF_WAY_THERE = "half_way_there",
  ALL_IN = "all_in",
}

export const initialGamification = {
  totalXp: 100,
  currentLevel: "🌱 Seedling",
  currentStreakMonths: 3,
  bestStreakMonths: 5,
  badgesEarned: [BadgeId.FIRST_STEPS, BadgeId.GOAL_SETTER, BadgeId.RISK_READY],
};

export const XP_VALS = {
  ONBOARDING: 100,
  SET_GOAL: 30,
  FIRST_SIP: 50,
  SIP_STREAK_1M: 25,
  SIP_STREAK_3M: 75,
  SIP_STREAK_6M: 150,
  GOAL_25: 40,
  GOAL_50: 60,
  GOAL_75: 80,
  GOAL_100: 200,
};

export function getLevel(xp: number): string {
  if (xp >= 4000) return "Financial Guru 💎";
  if (xp >= 2000) return "Wealth Architect 🏛️";
  if (xp >= 1000) return "Wealth Builder 💼";
  if (xp >= 500) return "Investor 📈";
  if (xp >= 200) return "Saver 🪙";
  return "Seedling 🌱";
}

export function calculateLevel(xp: number) {
  return {
    level: Math.floor(xp / 100),
    title: getLevel(xp),
  };
}

export function getXpToNextLevel(xp: number) {
  const currentLevelVal = Math.floor(xp / 100);
  const nextXPThreshold = (currentLevelVal + 1) * 100;
  return {
    nextLevel: getLevel(nextXPThreshold),
    remaining: nextXPThreshold - xp,
    target: 100,
  };
}

export async function awardXP(userId: string, xp: number, message: string) {
  console.log(`Mock XP awarded: ${xp} for ${message}`);
  return { success: true };
}

export async function unlockBadge(userId: string, badge: BadgeId) {
  console.log(`Mock Badge unlocked: ${badge}`);
  return { success: true };
}
