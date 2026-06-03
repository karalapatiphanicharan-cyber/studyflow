import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Subject } from '../types';

interface SubjectState {
  subjects: Subject[];
  addSubject: (subject: Subject) => void;
  updateSubject: (subject: Subject) => void;
  deleteSubject: (id: string) => void;
  resetSubjects: () => void;
}

export const useSubjectStore = create<SubjectState>()(
  persist(
    (set) => ({
      subjects: [],
      addSubject: (subject) =>
        set((state) => ({ subjects: [...state.subjects, subject] })),
      updateSubject: (updatedSubject) =>
        set((state) => ({
          subjects: state.subjects.map((s) =>
            s.id === updatedSubject.id ? updatedSubject : s
          ),
        })),
      deleteSubject: (id) =>
        set((state) => ({
          subjects: state.subjects.filter((s) => s.id !== id),
        })),
      resetSubjects: () => set({ subjects: [] }),
    }),
    {
      name: 'studyflow-subjects',
    }
  )
);
