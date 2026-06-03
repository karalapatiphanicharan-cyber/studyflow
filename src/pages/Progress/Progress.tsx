import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { GlassCard } from '../../components/ui/GlassCard';

const Progress = () => {
  const subjects = useSubjectStore((state) => state.subjects);
  const tasks = usePlannerStore((state) => state.tasks);
  const revisions = usePlannerStore((state) => state.revisions);

  const stats = useMemo(() => {
    return subjects.map(subject => {
      const subjectTasks = tasks.filter(t => t.subjectId === subject.id);
      const subjectRevisions = revisions.filter(r => r.subjectId === subject.id);

      const completedTasks = subjectTasks.filter(t => t.status === 'Completed').length;
      const completedRevisions = subjectRevisions.filter(r => r.status === 'Completed').length;

      const taskProgress = subjectTasks.length > 0 ? (completedTasks / subjectTasks.length) * 100 : 0;
      const revisionProgress = subjectRevisions.length > 0 ? (completedRevisions / subjectRevisions.length) * 100 : 0;

      return {
        id: subject.id,
        name: subject.name,
        taskProgress,
        revisionProgress,
        overall: (taskProgress * 0.7) + (revisionProgress * 0.3)
      };
    });
  }, [subjects, tasks, revisions]);

  const totalOverallProgress = useMemo(() => {
    if (stats.length === 0) return 0;
    return stats.reduce((acc, s) => acc + s.overall, 0) / stats.length;
  }, [stats]);

  return (
    <div className="space-y-10 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Progress Tracker</h1>
        <p className="text-white/50 text-sm md:text-base font-medium">Visualize your academic journey across all subjects</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <GlassCard className="lg:col-span-1 flex flex-col items-center justify-center p-12 border-white/5 bg-white/[0.02]">
          <h3 className="text-xl font-bold mb-10 tracking-tight">Total Mastery</h3>
          <ProgressRing value={totalOverallProgress} size={220} strokeWidth={16} label="Complete" className="text-white" />
          <div className="mt-12 grid grid-cols-2 gap-4 w-full">
            <div className="text-center p-5 glass bg-white/5 rounded-2xl border-white/5">
              <p className="text-3xl font-black">{tasks.filter(t => t.status === 'Completed').length}</p>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-1">Tasks Done</p>
            </div>
            <div className="text-center p-5 glass bg-white/5 rounded-2xl border-white/5">
              <p className="text-3xl font-black">{revisions.filter(r => r.status === 'Completed').length}</p>
              <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mt-1">Revisions</p>
            </div>
          </div>
        </GlassCard>

        <div className="lg:col-span-2 space-y-8">
          <h3 className="text-2xl font-bold tracking-tight opacity-80">Subject Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map(s => (
              <GlassCard key={s.id} className="p-6 border-white/5 bg-white/[0.01]">
                <h4 className="font-bold text-xl mb-6 truncate tracking-tight">{s.name}</h4>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                      <span className="text-white/40">Study Completion</span>
                      <span className="text-white">{Math.round(s.taskProgress)}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.taskProgress}%` }}
                        className="bg-white h-full shadow-[0_0_10px_rgba(255,255,255,0.3)]"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] mb-2">
                      <span className="text-white/40">Revision Mastery</span>
                      <span className="text-indigo-400">{Math.round(s.revisionProgress)}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.revisionProgress}%` }}
                        className="bg-indigo-500 h-full shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
            {subjects.length === 0 && (
              <div className="col-span-full py-24 glass rounded-[2rem] border-dashed border-white/10 text-center px-8 opacity-50 grayscale">
                <p className="text-xl font-bold mb-2">No progress data available</p>
                <p className="text-sm font-medium">Complete your first study task to see analytics here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
