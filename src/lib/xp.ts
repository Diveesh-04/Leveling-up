// XP thresholds per level (level -> total XP needed)
export function xpForLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level - 1));
}

export function getLevelFromXP(totalXP: number): { level: number; currentXP: number; nextLevelXP: number } {
  let level = 1;
  let xpAccumulated = 0;
  while (true) {
    const needed = xpForLevel(level);
    if (xpAccumulated + needed > totalXP) {
      return {
        level,
        currentXP: totalXP - xpAccumulated,
        nextLevelXP: needed,
      };
    }
    xpAccumulated += needed;
    level++;
  }
}

export function getRank(level: number): string {
  if (level >= 80) return 'SSS';
  if (level >= 60) return 'SS';
  if (level >= 45) return 'S';
  if (level >= 35) return 'A';
  if (level >= 25) return 'B';
  if (level >= 15) return 'C';
  if (level >= 8) return 'D';
  return 'E';
}

export function getTitle(rank: string): string {
  const titles: Record<string, string> = {
    'E': 'Novice Hunter',
    'D': 'Apprentice',
    'C': 'Warrior',
    'B': 'Shadow Soldier',
    'A': 'Elite Hunter',
    'S': 'Monarch',
    'SS': 'Shadow Monarch',
    'SSS': 'Absolute Being',
  };
  return titles[rank] || 'Novice Hunter';
}

export const XP_REWARDS = {
  strength: { base: 15, label: 'Workout' },
  intelligence: { base: 10, label: 'Study Session' },
  vitality: { base: 8, label: 'Meal Logged' },
  discipline: { base: 5, label: 'Habit Checked' },
} as const;

export type StatCategory = keyof typeof XP_REWARDS;

export function getStatLevel(statXP: number): number {
  return getLevelFromXP(statXP).level;
}
