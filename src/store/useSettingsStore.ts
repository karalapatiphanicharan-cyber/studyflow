import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useSubjectStore } from './useSubjectStore';
import { usePlannerStore } from './usePlannerStore';
import { useProgressStore } from './useProgressStore';
import { useAchievementStore } from './useAchievementStore';

interface SettingsState {
  resetAllData: () => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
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
