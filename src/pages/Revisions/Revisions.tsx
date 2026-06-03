import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isPast, parseISO, isToday, isFuture } from 'date-fns';
import { usePlannerStore } from '../../store/usePlannerStore';
import { generateRevisions } from '../../services/planner';
import { GlassCard } from '../../components/ui/GlassCard';
import { Button } from '../../components/ui/Button';
import { cn, formatDate } from '../../lib/utils';
import { awardXP } from '../../services/gamification';

const Revisions = () => {
  const { tasks, revisions, setRevisions, updateRevisionStatus } = usePlannerStore();

  // Automatically generate revisions for newly completed tasks
  useEffect(() => {
    const completedTasks = tasks.filter(t => t.status === 'Completed' && t.completedAt);
    let newRevisions = [...revisions];
    let added = false;

    completedTasks.forEach(task => {
      // Check if revisions already exist for this task's chapter
      const existing = revisions.some(r => r.subjectId === task.subjectId && r.chapterNumber === task.chapterNumber);
      if (!existing) {
        const generated = generateRevisions(task);
        newRevisions = [...newRevisions, ...generated];
        added = true;
      }
    });

    if (added) {
      setRevisions(newRevisions);
    }
  }, [tasks, revisions, setRevisions]);

  const handleCompleteRevision = (revId: string) => {
    const rev = revisions.find(r => r.id === revId);
    if (rev) {
      updateRevisionStatus(revId, 'Completed', new Date().toISOString());
      awardXP('REVISION_COMPLETED', `Revised: ${rev.subjectName} - Chapter ${rev.chapterNumber} (Rev ${rev.revisionNumber})`);
    }
  };

  const upcomingRevisions = revisions
    .filter(r => r.status === 'Pending')
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());

  const completedRevisions = revisions
    .filter(r => r.status === 'Completed')
    .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black mb-2">Revision Planner</h1>
        <p className="text-white/50">Master your memory with spaced repetition (1-3-7 day method)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Revisions */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span>🚀</span> Upcoming Revisions
          </h3>
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {upcomingRevisions.length > 0 ? upcomingRevisions.map((rev) => (
                <motion.div
                  key={rev.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className={cn(
                    "glass p-5 rounded-2xl border-white/5 flex items-center justify-between group",
                    isPast(parseISO(rev.scheduledDate)) && !isToday(parseISO(rev.scheduledDate)) ? "border-red-500/20 bg-red-500/5" : ""
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex flex-col items-center justify-center font-black border border-indigo-500/20">
                      <span className="text-[10px] uppercase opacity-60">REV</span>
                      <span className="text-lg leading-none">{rev.revisionNumber}</span>
                    </div>
                    <div>
                      <h4 className="font-bold">{rev.subjectName}</h4>
                      <p className="text-xs text-white/40">
                        Chapter {rev.chapterNumber} • {formatDate(rev.scheduledDate)}
                        {isPast(parseISO(rev.scheduledDate)) && !isToday(parseISO(rev.scheduledDate)) && (
                          <span className="text-red-400 ml-2 font-bold uppercase text-[10px]">Overdue</span>
                        )}
                      </p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleCompleteRevision(rev.id)}
                    className="rounded-full shadow-indigo-500/20"
                  >
                    Done
                  </Button>
                </motion.div>
              )) : (
                <div className="py-12 glass rounded-2xl border-dashed border-white/10 text-center">
                  <p className="text-white/40">No revisions scheduled. Complete study tasks to generate revisions!</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Revision History */}
        <section className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <span>📜</span> Completed Revisions
          </h3>
          <div className="space-y-4 opacity-70">
            {completedRevisions.length > 0 ? completedRevisions.map((rev) => (
              <div key={rev.id} className="glass p-4 rounded-2xl border-white/5 bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center text-sm">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{rev.subjectName}</h4>
                    <p className="text-[10px] text-white/40 uppercase font-bold">
                      Chapter {rev.chapterNumber} • Rev {rev.revisionNumber}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-white/30 uppercase font-bold">Finished on</p>
                  <p className="text-xs font-medium">{formatDate(rev.completedAt!)}</p>
                </div>
              </div>
            )) : (
              <p className="text-center py-12 text-white/30 italic">No completed revisions yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Revisions;
