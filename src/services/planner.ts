import { addDays, differenceInDays, startOfDay } from 'date-fns';
import { Subject, Task, Revision, Difficulty } from '../types';

export const generateStudyPlan = (subject: Subject): Task[] => {
  const { id: subjectId, name: subjectName, examDate, totalChapters, estimatedStudyHours, difficulty, confidenceLevel } = subject;

  const today = startOfDay(new Date());
  const exam = startOfDay(new Date(examDate));
  const availableDays = differenceInDays(exam, today);

  if (availableDays <= 0) return [];

  const tasks: Task[] = [];

  // Weights based on difficulty
  const difficultyWeight = {
    'Easy': 1,
    'Medium': 1.5,
    'Hard': 2
  }[difficulty];

  // Weight based on confidence (lower confidence = more time)
  const confidenceWeight = (100 - confidenceLevel) / 50 + 1; // ranges from 1 to 3

  const totalWeightedEffort = difficultyWeight * confidenceWeight;

  // Distribute chapters
  // For simplicity, we assign each chapter to a day.
  // If chapters > available days, multiple chapters per day.
  // If chapters < available days, spread them out.

  for (let i = 1; i <= totalChapters; i++) {
    // Calculate which day this chapter should be studied
    const dayOffset = Math.floor(((i - 1) / totalChapters) * availableDays);
    const scheduledDate = addDays(today, dayOffset).toISOString();

    // Duration in minutes
    const duration = Math.round((estimatedStudyHours * 60 * difficultyWeight * confidenceWeight) / totalChapters);

    tasks.push({
      id: crypto.randomUUID(),
      subjectId,
      subjectName,
      chapterNumber: i,
      duration,
      scheduledDate,
      status: 'Todo'
    });
  }

  return tasks;
};

export const generateRevisions = (task: Task): Revision[] => {
  const completionDate = new Date(task.completedAt || new Date());

  const intervals = [1, 3, 7]; // Spaced repetition intervals

  return intervals.map((days, index) => ({
    id: crypto.randomUUID(),
    subjectId: task.subjectId,
    subjectName: task.subjectName,
    chapterNumber: task.chapterNumber,
    revisionNumber: (index + 1) as 1 | 2 | 3,
    scheduledDate: addDays(completionDate, days).toISOString(),
    status: 'Pending'
  }));
};
