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
  const stats = useProgressStore.getState().stats;
  const unlockAchievement = useAchievementStore.getState().unlockAchievement;
  const tasks = usePlannerStore.getState().tasks;
  const revisions = usePlannerStore.getState().revisions;
  const subjects = useSubjectStore.getState().subjects;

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
  subjects.forEach(subject => {
    const subjectTasks = tasks.filter(t => t.subjectId === subject.id);
    if (subjectTasks.length > 0 && subjectTasks.every(t => t.status === 'Completed')) {
      unlockAchievement('SUBJECT_FINISHED');
    }
  });

  // PERFECT_WEEK
  // Logic: Check if there were any tasks in the last 7 days and all are completed
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const recentTasks = tasks.filter(t => new Date(t.scheduledDate) >= sevenDaysAgo && new Date(t.scheduledDate) <= now);
  if (recentTasks.length >= 5 && recentTasks.every(t => t.status === 'Completed')) {
    unlockAchievement('PERFECT_WEEK');
  }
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
  // Check achievements after a short delay to ensure state has updated
  setTimeout(checkAchievements, 100);
};
