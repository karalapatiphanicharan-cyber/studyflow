import { useProgressStore } from '../store/useProgressStore';
import { useAchievementStore } from '../store/useAchievementStore';
import { usePlannerStore } from '../store/usePlannerStore';
import { useSubjectStore } from '../store/useSubjectStore';

export const XP_VALUES = {
  TASK_COMPLETED: 10,
  REVISION_COMPLETED: 5,
  SUBJECT_FINISHED: 25,
  PERFECT_WEEK: 50,
};

export const checkAchievements = () => {
  const { stats, activities } = useProgressStore.getState();
  const { achievements, unlockAchievement } = useAchievementStore.getState();
  const { tasks, revisions } = usePlannerStore.getState();
  const { subjects } = useSubjectStore.getState();

  // FIRST_SUBJECT
  if (subjects.length >= 1) unlockAchievement('FIRST_SUBJECT');

  // FIRST_TASK
  const completedTasks = tasks.filter(t => t.status === 'Completed');
  if (completedTasks.length >= 1) unlockAchievement('FIRST_TASK');

  // TASKS_7
  if (completedTasks.length >= 7) unlockAchievement('TASKS_7');

  // TASKS_25
  if (completedTasks.length >= 25) unlockAchievement('TASKS_25');

  // XP_50
  if (stats.xp >= 50) unlockAchievement('XP_50');

  // XP_100
  if (stats.xp >= 100) unlockAchievement('XP_100');

  // FIRST_REVISION
  const completedRevisions = revisions.filter(r => r.status === 'Completed');
  if (completedRevisions.length >= 1) unlockAchievement('FIRST_REVISION');

  // SUBJECT_FINISHED
  // Check if any subject has all its tasks completed
  subjects.forEach(subject => {
    const subjectTasks = tasks.filter(t => t.subjectId === subject.id);
    if (subjectTasks.length > 0 && subjectTasks.every(t => t.status === 'Completed')) {
      unlockAchievement('SUBJECT_FINISHED');
    }
  });

  // PERFECT_WEEK
  // Simplified: check if last 7 days had tasks and all were completed
  // This is a bit complex for a simple check, but we can implement a basic version
};

export const awardXP = (type: keyof typeof XP_VALUES, description: string) => {
  const amount = XP_VALUES[type];
  useProgressStore.getState().addXP(amount);
  useProgressStore.getState().addActivity({
    id: crypto.randomUUID(),
    type: type === 'REVISION_COMPLETED' ? 'REVISION_COMPLETED' : 'TASK_COMPLETED',
    description,
    timestamp: new Date().toISOString(),
    xpEarned: amount,
  });
  checkAchievements();
};
