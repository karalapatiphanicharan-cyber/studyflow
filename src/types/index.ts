export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type TaskStatus = 'Todo' | 'In Progress' | 'Completed' | 'Missed';

export interface Subject {
  id: string;
  name: string;
  examDate: string;
  difficulty: Difficulty;
  confidenceLevel: number;
  totalChapters: number;
  estimatedStudyHours: number;
  createdAt: string;
}

export interface Task {
  id: string;
  subjectId: string;
  subjectName: string;
  chapterNumber: number;
  duration: number; // in minutes
  scheduledDate: string;
  status: TaskStatus;
  completedAt?: string;
}

export interface Revision {
  id: string;
  subjectId: string;
  subjectName: string;
  chapterNumber: number;
  revisionNumber: 1 | 2 | 3;
  scheduledDate: string;
  status: 'Pending' | 'Completed';
  completedAt?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  requirement: string;
  unlockedAt?: string;
  type:
    | 'FIRST_SUBJECT'
    | 'FIRST_TASK'
    | 'TASKS_7'
    | 'TASKS_25'
    | 'XP_50'
    | 'XP_100'
    | 'FIRST_REVISION'
    | 'SUBJECT_FINISHED'
    | 'PERFECT_WEEK';
}

export interface Activity {
  id: string;
  type: 'TASK_COMPLETED' | 'REVISION_COMPLETED' | 'SUBJECT_ADDED' | 'ACHIEVEMENT_UNLOCKED' | 'LEVEL_UP';
  description: string;
  timestamp: string;
  xpEarned?: number;
}

export interface UserStats {
  xp: number;
  level: number;
  rank: 'Beginner' | 'Learner' | 'Scholar' | 'Master' | 'Exam Warrior';
}

export interface Settings {
  theme: 'light' | 'dark';
}

export interface AppData {
  subjects: Subject[];
  tasks: Task[];
  revisions: Revision[];
  achievements: Achievement[];
  activities: Activity[];
  stats: UserStats;
  settings: Settings;
}
