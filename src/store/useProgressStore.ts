import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Activity, UserStats } from '../types';

interface ProgressState {
  stats: UserStats;
  activities: Activity[];
  addXP: (amount: number) => void;
  addActivity: (activity: Activity) => void;
  resetProgress: () => void;
  setStats: (stats: UserStats) => void;
  setActivities: (activities: Activity[]) => void;
}

const XP_LEVELS = [
  { min: 1000, rank: 'Exam Warrior' as const },
  { min: 500, rank: 'Master' as const },
  { min: 250, rank: 'Scholar' as const },
  { min: 100, rank: 'Learner' as const },
  { min: 0, rank: 'Beginner' as const },
];

const INITIAL_STATS: UserStats = {
  xp: 0,
  level: 1,
  rank: 'Beginner',
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      stats: INITIAL_STATS,
      activities: [],
      addXP: (amount) => {
        const { xp } = get().stats;
        const newXP = xp + amount;

        let newRank: UserStats['rank'] = 'Beginner';
        for (const level of XP_LEVELS) {
          if (newXP >= level.min) {
            newRank = level.rank;
            break;
          }
        }

        const newLevel = Math.floor(newXP / 100) + 1;
        const oldLevel = get().stats.level;

        set({
          stats: {
            xp: newXP,
            level: newLevel,
            rank: newRank,
          },
        });

        if (newLevel > oldLevel) {
          get().addActivity({
            id: crypto.randomUUID(),
            type: 'LEVEL_UP',
            description: `Reached Level ${newLevel}!`,
            timestamp: new Date().toISOString(),
          });
        }
      },
      addActivity: (activity) =>
        set((state) => ({ activities: [activity, ...state.activities].slice(0, 50) })),
      resetProgress: () => set({ stats: INITIAL_STATS, activities: [] }),
      setStats: (stats) => set({ stats }),
      setActivities: (activities) => set({ activities }),
    }),
    {
      name: 'studyflow-progress',
    }
  )
);
