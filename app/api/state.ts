export type LeaderboardEntry = {
  wallet: string;
  score: number;
};

export const leaderboard = new Map<string, LeaderboardEntry>();

export function addScore(wallet: string, score: number) {
  const existing = leaderboard.get(wallet);
  if (!existing) {
    leaderboard.set(wallet, { wallet, score });
  } else {
    existing.score += score;
  }
}

export function getLeaderboard(): LeaderboardEntry[] {
  return Array.from(leaderboard.values())
    .sort((a, b) => b.score - a.score)
    .slice(0, 100);
}
