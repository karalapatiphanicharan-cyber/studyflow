import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Achievement } from '../types';

interface AchievementState {
  achievements: Achievement[];
  unlockAchievement: (type: Achievement['type']) => void;
  resetAchievements: () => void;
  setAchievements: (achievements: Achievement[]) => void;
}

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: '1', type: 'FIRST_SUBJECT', title: 'Getting Started', description: 'Add your first subject', requirement: 'Add 1 subject' },
  { id: '2', type: 'FIRST_TASK', title: 'First Step', description: 'Complete your first study task', requirement: 'Complete 1 task' },
  { id: '3', type: 'TASKS_7', title: 'Weekly Warrior', description: 'Complete 7 tasks', requirement: 'Complete 7 tasks' },
  { id: '4', type: 'TASKS_25', title: 'Dedicated Student', description: 'Complete 25 tasks', requirement: 'Complete 25 tasks' },
  { id: '5', type: 'XP_50', title: 'XP Novice', description: 'Earn 50 XP', requirement: 'Earn 50 XP' },
  { id: '6', type: 'XP_100', title: 'XP Collector', description: 'Earn 100 XP', requirement: 'Earn 100 XP' },
  { id: '7', type: 'FIRST_REVISION', title: 'Memory Master', description: 'Complete your first revision', requirement: 'Complete 1 revision' },
  { id: '8', type: 'SUBJECT_FINISHED', title: 'Subject Master', description: 'Complete all tasks for a subject', requirement: 'Finish 1 subject' },
  { id: '9', type: 'PERFECT_WEEK', title: 'Perfect Week', description: 'Complete all tasks in a week', requirement: 'No missed tasks in 7 days' },
];

export const useAchievementStore = create<AchievementState>()(
  persist(
    (set) => ({
      achievements: INITIAL_ACHIEVEMENTS,
      unlockAchievement: (type) =>
        set((state) => ({
          achievements: state.achievements.map((a) =>
            a.type === type && !a.unlockedAt
              ? { ...a, unlockedAt: new Date().toISOString() }
              : a
          ),
        })),
      resetAchievements: () => set({ achievements: INITIAL_ACHIEVEMENTS }),
      setAchievements: (achievements) => set({ achievements }),
    }),
    {
      name: 'studyflow-achievements',
    }
  )
);
