import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Settings } from '../types';
import { useSubjectStore } from './useSubjectStore';
import { usePlannerStore } from './usePlannerStore';
import { useProgressStore } from './useProgressStore';
import { useAchievementStore } from './useAchievementStore';

interface SettingsState {
  settings: Settings;
  setTheme: (theme: Settings['theme']) => void;
  resetAllData: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: {
        theme: 'dark',
      },
      setTheme: (theme) =>
        set((state) => ({
          settings: { ...state.settings, theme },
        })),
      resetAllData: () => {
        useSubjectStore.getState().resetSubjects();
        usePlannerStore.getState().resetPlanner();
        useProgressStore.getState().resetProgress();
        useAchievementStore.getState().resetAchievements();
        localStorage.clear();
        window.location.reload();
      },
    }),
    {
      name: 'studyflow-settings',
    }
  )
);
