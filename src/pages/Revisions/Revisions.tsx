import { useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isPast, parseISO, isToday } from 'date-fns';
import { usePlannerStore } from '../../store/usePlannerStore';
import { generateRevisions } from '../../services/planner';
import { Button } from '../../components/ui/Button';
import { cn, formatDate } from '../../lib/utils';
import { awardXP } from '../../services/gamification';

const Revisions = () => {
  const tasks = usePlannerStore((state) => state.tasks);
  const revisions = usePlannerStore((state) => state.revisions);
  const setRevisions = usePlannerStore((state) => state.setRevisions);
  const updateRevisionStatus = usePlannerStore((state) => state.updateRevisionStatus);

  // Automatically generate revisions for newly completed tasks
  useEffect(() => {
    const completedTasks = tasks.filter(t => t.status === 'Completed' && t.completedAt);
    let currentRevisions = [...revisions];
    let added = false;

    completedTasks.forEach(task => {
      // Check if revisions already exist for this task's subject AND chapter
      const existing = currentRevisions.some(r => r.subjectId === task.subjectId && r.chapterNumber === task.chapterNumber);
      if (!existing) {
        const generated = generateRevisions(task);
        currentRevisions = [...currentRevisions, ...generated];
        added = true;
      }
    });

    if (added) {
      setRevisions(currentRevisions);
    }
  }, [tasks, revisions, setRevisions]);

  const handleCompleteRevision = (revId: string) => {
    const rev = revisions.find(r => r.id === revId);
    if (rev) {
      updateRevisionStatus(revId, 'Completed', new Date().toISOString());
      awardXP('REVISION_COMPLETED', `Revised: ${rev.subjectName} - Ch ${rev.chapterNumber} (Rev ${rev.revisionNumber})`);
    }
  };

  const upcomingRevisions = useMemo(() =>
    revisions
      .filter(r => r.status === 'Pending')
      .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime()),
    [revisions]
  );

  const completedRevisions = useMemo(() =>
    revisions
      .filter(r => r.status === 'Completed')
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime()),
    [revisions]
  );

  return (
    <div className="space-y-10 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Revision Planner</h1>
        <p className="text-white/50 text-sm md:text-base font-medium">Master your memory with 1-3-7 day spaced repetition</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Upcoming Revisions */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-3 opacity-80">
            <span className="text-2xl">🚀</span> Upcoming
          </h3>
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {upcomingRevisions.length > 0 ? upcomingRevisions.map((rev) => (
                <motion.div
                  key={rev.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className={cn(
                    "glass p-6 rounded-2xl border-white/5 flex items-center justify-between group hover:bg-white/[0.05] transition-all",
                    isPast(parseISO(rev.scheduledDate)) && !isToday(parseISO(rev.scheduledDate)) ? "border-red-500/20 bg-red-500/5 shadow-[0_0_20px_rgba(239,68,68,0.05)]" : ""
                  )}
                >
                  <div className="flex items-center gap-5 min-w-0">
                    <div className="w-14 h-14 rounded-xl bg-indigo-500/10 text-indigo-400 flex flex-col items-center justify-center font-black border border-indigo-500/20 shadow-inner shrink-0">
                      <span className="text-[10px] uppercase opacity-60 tracking-tighter">REV</span>
                      <span className="text-xl leading-none">{rev.revisionNumber}</span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-lg truncate">{rev.subjectName}</h4>
                      <p className="text-xs text-white/40 font-medium">
                        Chapter {rev.chapterNumber} • {formatDate(rev.scheduledDate)}
                        {isPast(parseISO(rev.scheduledDate)) && !isToday(parseISO(rev.scheduledDate)) && (
                          <span className="text-red-400 ml-2 font-black uppercase text-[10px] tracking-widest">Overdue</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleCompleteRevision(rev.id)}
                    className="rounded-full shadow-lg shadow-indigo-500/10 px-6 font-bold"
                  >
                    Done
                  </Button>
                </motion.div>
              )) : (
                <div className="py-20 glass rounded-[2rem] border-dashed border-white/10 text-center">
                  <p className="text-white/40 font-medium px-8">No revisions scheduled. Complete study tasks to automatically generate your first revision!</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Revision History */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-3 opacity-80">
            <span className="text-2xl">📜</span> Completed
          </h3>
          <div className="space-y-4">
            {completedRevisions.length > 0 ? completedRevisions.map((rev) => (
              <div key={rev.id} className="glass p-5 rounded-2xl border-white/5 bg-white/[0.02] flex items-center justify-between opacity-60 hover:opacity-100 transition-all">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center text-sm border border-green-500/20">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-base truncate max-w-[150px] md:max-w-none">{rev.subjectName}</h4>
                    <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">
                      Ch {rev.chapterNumber} • Revision {rev.revisionNumber}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-white/30 uppercase font-black tracking-tighter">Finished</p>
                  <p className="text-xs font-bold text-white/60">{formatDate(rev.completedAt!)}</p>
                </div>
              </div>
            )) : (
              <div className="py-20 flex flex-col items-center justify-center text-center opacity-30 grayscale">
                <span className="text-5xl mb-4">⏳</span>
                <p className="italic font-medium">No completed revisions yet.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Revisions;
