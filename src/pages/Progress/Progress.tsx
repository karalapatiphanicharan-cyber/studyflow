import React from 'react';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { GlassCard } from '../../components/ui/GlassCard';
import { cn } from '../../lib/utils';

const Progress = () => {
  const { subjects } = useSubjectStore();
  const { tasks, revisions } = usePlannerStore();

  const calculateSubjectStats = (subjectId: string) => {
    const subjectTasks = tasks.filter(t => t.subjectId === subjectId);
    const subjectRevisions = revisions.filter(r => r.subjectId === subjectId);

    const completedTasks = subjectTasks.filter(t => t.status === 'Completed').length;
    const completedRevisions = subjectRevisions.filter(r => r.status === 'Completed').length;

    const taskProgress = subjectTasks.length > 0 ? (completedTasks / subjectTasks.length) * 100 : 0;
    const revisionProgress = subjectRevisions.length > 0 ? (completedRevisions / subjectRevisions.length) * 100 : 0;

    return {
      taskProgress,
      revisionProgress,
      total: (taskProgress + revisionProgress) / 2
    };
  };

  const overallProgress = subjects.length > 0
    ? subjects.reduce((acc, s) => acc + calculateSubjectStats(s.id).total, 0) / subjects.length
    : 0;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black mb-2">Progress Tracker</h1>
        <p className="text-white/50">Visualize your journey across all subjects</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-1 flex flex-col items-center justify-center p-12">
          <h3 className="text-xl font-bold mb-8">Overall Completion</h3>
          <ProgressRing value={overallProgress} size={200} strokeWidth={15} label="Complete" />
          <div className="mt-8 grid grid-cols-2 gap-4 w-full">
            <div className="text-center p-4 glass bg-white/5 rounded-2xl">
              <p className="text-2xl font-black">{tasks.filter(t => t.status === 'Completed').length}</p>
              <p className="text-[10px] font-bold text-white/40 uppercase">Tasks Done</p>
            </div>
            <div className="text-center p-4 glass bg-white/5 rounded-2xl">
              <p className="text-2xl font-black">{revisions.filter(r => r.status === 'Completed').length}</p>
              <p className="text-[10px] font-bold text-white/40 uppercase">Revisions</p>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold">Subject Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {subjects.map(subject => {
              const stats = calculateSubjectStats(subject.id);
              return (
                <GlassCard key={subject.id} className="p-5">
                  <h4 className="font-bold text-lg mb-4">{subject.name}</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/40 font-bold uppercase">Study Tasks</span>
                        <span className="font-bold">{Math.round(stats.taskProgress)}%</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-white h-full" style={{ width: `${stats.taskProgress}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-white/40 font-bold uppercase">Revisions</span>
                        <span className="font-bold">{Math.round(stats.revisionProgress)}%</span>
                      </div>
                      <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-500 h-full" style={{ width: `${stats.revisionProgress}%` }} />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
            {subjects.length === 0 && (
              <p className="col-span-full text-center py-12 text-white/30 italic glass rounded-2xl border-dashed border-white/10">
                No data to display. Add subjects and complete tasks to see progress.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
