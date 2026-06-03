import { useState } from 'react';
import { motion } from 'framer-motion';
import { isToday, isSameWeek, parseISO } from 'date-fns';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { generateStudyPlan } from '../../services/planner';
import { Button } from '../../components/ui/Button';
import { cn, formatDate } from '../../lib/utils';
import { awardXP } from '../../services/gamification';
import type { Task } from '../../types';

const Planner = () => {
  const { subjects } = useSubjectStore();
  const { tasks, setTasks, updateTaskStatus } = usePlannerStore();
  const [view, setView] = useState<'daily' | 'weekly' | 'all'>('daily');

  const handleGeneratePlan = () => {
    let allTasks: Task[] = [];
    subjects.forEach(subject => {
      const subjectTasks = generateStudyPlan(subject);
      allTasks = [...allTasks, ...subjectTasks];
    });
    // Sort by date
    allTasks.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());
    setTasks(allTasks);
  };

  const toggleTask = (taskId: string, currentStatus: Task['status']) => {
    const newStatus: Task['status'] = currentStatus === 'Completed' ? 'Todo' : 'Completed';
    const completedAt = newStatus === 'Completed' ? new Date().toISOString() : undefined;
    updateTaskStatus(taskId, newStatus, completedAt);

    if (newStatus === 'Completed') {
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        awardXP('TASK_COMPLETED', `Completed: ${task.subjectName} - Chapter ${task.chapterNumber}`);
      }
    }
  };

  const filteredTasks = tasks.filter(task => {
    const taskDate = parseISO(task.scheduledDate);
    if (view === 'daily') return isToday(taskDate);
    if (view === 'weekly') return isSameWeek(taskDate, new Date(), { weekStartsOn: 1 });
    return true;
  });

  return (
    <div className="space-y-8 pb-20 lg:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black mb-2">Study Planner</h1>
          <p className="text-white/50 text-sm md:text-base">Smart scheduling for your academic success</p>
        </div>
        <div className="flex gap-2">
          {subjects.length > 0 && (
            <Button variant="outline" onClick={handleGeneratePlan} className="w-full md:w-auto">
              🔄 Regenerate All Plans
            </Button>
          )}
        </div>
      </div>

      <div className="flex gap-1 p-1 glass w-full md:w-fit rounded-xl border-white/5">
        {(['daily', 'weekly', 'all'] as const).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={cn(
              "flex-1 md:flex-none px-4 md:px-6 py-2 rounded-lg text-sm font-bold capitalize transition-all",
              view === v ? "bg-white/10 text-white shadow-lg" : "text-white/40 hover:text-white/60"
            )}
          >
            {v}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filteredTasks.length > 0 ? (
          <div className="grid grid-cols-1 gap-4">
            {filteredTasks.map((task) => (
              <motion.div
                layout
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "glass p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border-white/5 transition-all group",
                  task.status === 'Completed' ? "bg-green-500/5 opacity-80" : ""
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-12 h-12 min-w-[3rem] rounded-xl flex flex-col items-center justify-center font-black",
                    task.status === 'Completed' ? "bg-green-500/20 text-green-400" : "bg-white/5 text-white/60"
                  )}>
                    <span className="text-[10px] uppercase leading-none opacity-40">CH</span>
                    <span className="text-lg leading-none">{task.chapterNumber}</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className={cn(
                      "font-bold text-lg truncate",
                      task.status === 'Completed' && "line-through text-white/40"
                    )}>
                      {task.subjectName}
                    </h4>
                    <p className="text-xs text-white/40">
                      {formatDate(task.scheduledDate)} • {task.duration} mins
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4">
                  <div className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase",
                    task.status === 'Completed' ? "bg-green-500/20 text-green-400" : "bg-white/5 text-white/40"
                  )}>
                    {task.status}
                  </div>
                  <Button
                    size="sm"
                    variant={task.status === 'Completed' ? 'ghost' : 'primary'}
                    onClick={() => toggleTask(task.id, task.status)}
                    className="rounded-full w-10 h-10 p-0 flex-shrink-0"
                    aria-label={task.status === 'Completed' ? "Mark as todo" : "Mark as completed"}
                  >
                    {task.status === 'Completed' ? '↩️' : '✅'}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center glass rounded-3xl border-dashed border-white/10 text-center px-4">
            <span className="text-6xl mb-4" role="img" aria-label="Calendar">📅</span>
            <h3 className="text-xl font-bold mb-2">No tasks found</h3>
            <p className="text-white/40 mb-6 max-w-xs">
              {subjects.length === 0
                ? "Add your subjects first to generate a study plan."
                : tasks.length === 0
                  ? "You haven't generated any study plans yet."
                  : `No tasks for the ${view} view.`}
            </p>
            {subjects.length > 0 && tasks.length === 0 && (
              <Button onClick={handleGeneratePlan}>
                Generate Study Schedule
              </Button>
            )}
            {subjects.length === 0 && (
              <Button onClick={() => window.location.href='/subjects'}>
                Go to Subjects
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Planner;
