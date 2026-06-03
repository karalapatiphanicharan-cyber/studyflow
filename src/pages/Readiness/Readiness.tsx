import { useMemo } from 'react';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { ProgressRing } from '../../components/ui/ProgressRing';
import { GlassCard } from '../../components/ui/GlassCard';
import { cn } from '../../lib/utils';
import type { Subject } from '../../types';

interface ReadinessScore {
  score: number;
  status: string;
  color: string;
}

const Readiness = () => {
  const subjects = useSubjectStore((state) => state.subjects);
  const tasks = usePlannerStore((state) => state.tasks);
  const revisions = usePlannerStore((state) => state.revisions);

  const getReadinessData = (subject: Subject, tasks: any[], revisions: any[]): ReadinessScore => {
    const subjectTasks = tasks.filter(t => t.subjectId === subject.id);
    const subjectRevisions = revisions.filter(r => r.subjectId === subject.id);

    const taskComp = subjectTasks.length > 0
      ? (subjectTasks.filter(t => t.status === 'Completed').length / subjectTasks.length) * 100
      : 0;

    const revComp = subjectRevisions.length > 0
      ? (subjectRevisions.filter(r => r.status === 'Completed').length / subjectRevisions.length) * 100
      : 0;

    const score = (subject.confidenceLevel * 0.3) + (taskComp * 0.4) + (revComp * 0.3);

    let status = '';
    let color = '';
    if (score < 40) { status = 'Needs Attention'; color = 'text-red-400'; }
    else if (score < 70) { status = 'Improving'; color = 'text-yellow-400'; }
    else if (score < 90) { status = 'Well Prepared'; color = 'text-blue-400'; }
    else { status = 'Exam Ready'; color = 'text-green-400'; }

    return { score, status, color };
  };

  const sortedSubjects = useMemo(() => {
    return subjects
      .map(s => ({ ...s, readiness: getReadinessData(s, tasks, revisions) }))
      .sort((a, b) => b.readiness.score - a.readiness.score);
  }, [subjects, tasks, revisions]);

  return (
    <div className="space-y-8 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-black mb-2">Readiness Dashboard</h1>
        <p className="text-white/50 text-sm md:text-base font-medium">Are you prepared for your upcoming exams?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {sortedSubjects.map(subject => (
          <GlassCard key={subject.id} className="flex flex-col items-center text-center p-8 border-white/5">
            <h3 className="text-xl font-bold mb-6 truncate w-full">{subject.name}</h3>

            <div className="relative mb-6">
              <ProgressRing
                value={subject.readiness.score}
                size={160}
                strokeWidth={12}
                label="Ready"
                className={subject.readiness.color}
              />
            </div>

            <div className={cn("text-lg font-black uppercase tracking-widest mb-6", subject.readiness.color)}>
              {subject.readiness.status}
            </div>

            <div className="grid grid-cols-2 gap-4 w-full pt-6 border-t border-white/5">
              <div className="text-center">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Confidence</p>
                <p className="font-bold">{subject.confidenceLevel}%</p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mb-1">Study Progress</p>
                <p className="font-bold">
                  {Math.round(tasks.filter(t => t.subjectId === subject.id && t.status === 'Completed').length /
                  Math.max(1, tasks.filter(t => t.subjectId === subject.id).length) * 100)}%
                </p>
              </div>
            </div>
          </GlassCard>
        ))}

        {subjects.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center glass rounded-3xl border-dashed border-white/10 text-center px-4">
            <span className="text-6xl mb-4" role="img" aria-label="Target">🎯</span>
            <h3 className="text-xl font-bold mb-2">No readiness data</h3>
            <p className="text-white/40 text-center max-w-xs font-medium">
              Add subjects and start tracking your tasks to calculate your exam readiness score.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Readiness;
