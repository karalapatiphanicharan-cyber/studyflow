import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, Revision } from '../types';

interface PlannerState {
  tasks: Task[];
  revisions: Revision[];
  setTasks: (tasks: Task[]) => void;
  updateTaskStatus: (taskId: string, status: Task['status'], completedAt?: string) => void;
  setRevisions: (revisions: Revision[]) => void;
  updateRevisionStatus: (revisionId: string, status: Revision['status'], completedAt?: string) => void;
  clearTasksBySubject: (subjectId: string) => void;
  clearRevisionsBySubject: (subjectId: string) => void;
  resetPlanner: () => void;
}

export const usePlannerStore = create<PlannerState>()(
  persist(
    (set) => ({
      tasks: [],
      revisions: [],
      setTasks: (tasks) => set({ tasks }),
      updateTaskStatus: (taskId, status, completedAt) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, status, completedAt } : t
          ),
        })),
      setRevisions: (revisions) => set({ revisions }),
      updateRevisionStatus: (revisionId, status, completedAt) =>
        set((state) => ({
          revisions: state.revisions.map((r) =>
            r.id === revisionId ? { ...r, status, completedAt } : r
          ),
        })),
      clearTasksBySubject: (subjectId) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.subjectId !== subjectId),
        })),
      clearRevisionsBySubject: (subjectId) =>
        set((state) => ({
          revisions: state.revisions.filter((r) => r.subjectId !== subjectId),
        })),
      resetPlanner: () => set({ tasks: [], revisions: [] }),
    }),
    {
      name: 'studyflow-planner',
    }
  )
);
