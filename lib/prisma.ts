// Mocking Prisma Client to avoid build errors when disconnected
export const prisma = {
  user: { findUnique: async () => null, create: async () => ({}) },
  userGamification: { findUnique: async () => null, create: async () => ({}), update: async () => ({}) },
  gamificationEvent: { create: async () => ({}) },
  financialGoal: { findMany: async () => [], create: async () => ({}) },
  portfolioHolding: { findMany: async () => [], create: async () => ({}) },
  $transaction: async (actions: any) => actions,
};
