import { differenceInDays, isToday, isFuture, parseISO } from 'date-fns';
import { useSubjectStore } from '../../store/useSubjectStore';
import { usePlannerStore } from '../../store/usePlannerStore';
import { useProgressStore } from '../../store/useProgressStore';
import { StatCard } from '../../components/dashboard/StatCard';
import { GlassCard } from '../../components/ui/GlassCard';
import { cn, formatDate } from '../../lib/utils';

const Dashboard = () => {
  const { subjects } = useSubjectStore();
  const { tasks, revisions } = usePlannerStore();
  const { stats, activities } = useProgressStore();

  const upcomingExams = [...subjects]
    .filter(s => new Date(s.examDate) > new Date())
    .sort((a, b) => new Date(a.examDate).getTime() - new Date(b.examDate).getTime())
    .slice(0, 3);

  const completedTasks = tasks.filter(t => t.status === 'Completed');
  const completionRate = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  const todayTasks = tasks.filter(t => isToday(parseISO(t.scheduledDate)));
  const pendingRevisions = revisions.filter(r => r.status === 'Pending' && (isToday(parseISO(r.scheduledDate)) || isFuture(parseISO(r.scheduledDate))));

  const totalStudyHours = tasks.reduce((acc, t) => acc + (t.status === 'Completed' ? t.duration : 0), 0) / 60;

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">Welcome Back</h1>
          <p className="text-primary/50 font-medium">Your study journey is looking great today.</p>
        </div>
        <div className="flex items-center gap-4 glass p-4 rounded-2xl border-white/5 bg-white/5">
          <div className="text-right">
            <p className="text-[10px] font-bold text-primary/40 uppercase tracking-widest">Global Rank</p>
            <p className="text-lg font-black">{stats.rank}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-2xl shadow-lg shadow-orange-500/20 animate-pulse">
            🔥
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Subjects" value={subjects.length} emoji="📚" />
        <StatCard label="Upcoming Exams" value={upcomingExams.length} emoji="🎯" />
        <StatCard label="Study Hours" value={totalStudyHours.toFixed(1)} subValue="hrs" emoji="⏱️" />
        <StatCard label="Completion" value={`${completionRate}%`} emoji="✅" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Exams & Tasks */}
        <div className="lg:col-span-2 space-y-10">
          {/* Upcoming Exams Countdown */}
          <section>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 opacity-80">
              <span className="text-2xl">📅</span> Upcoming Exams
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingExams.map(subject => {
                const daysLeft = differenceInDays(parseISO(subject.examDate), new Date());
                return (
                  <GlassCard key={subject.id} className="relative overflow-hidden group border-white/5">
                    <div className="flex justify-between items-start mb-6">
                      <div className="min-w-0 pr-4">
                        <h4 className="font-bold text-lg truncate">{subject.name}</h4>
                        <p className="text-xs text-primary/40">{formatDate(subject.examDate)}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-3xl font-black tracking-tighter">{daysLeft}</span>
                        <p className="text-[10px] font-bold text-primary/30 uppercase tracking-wider">Days</p>
                      </div>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-white h-full transition-all duration-1000"
                        style={{ width: `${Math.min(100, Math.max(0, 100 - (daysLeft * 2)))}%` }}
                      />
                    </div>
                  </GlassCard>
                );
              })}
              {upcomingExams.length === 0 && (
                <div className="col-span-full glass p-12 rounded-3xl border-dashed border-white/10 text-center">
                  <p className="text-primary/40 font-medium">No upcoming exams. Add subjects to track them!</p>
                </div>
              )}
            </div>
          </section>

          {/* Today's Tasks */}
          <section>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 opacity-80">
              <span className="text-2xl">📝</span> Today's Schedule
            </h3>
            <div className="space-y-4">
              {todayTasks.length > 0 ? todayTasks.map(task => (
                <div key={task.id} className="glass p-5 rounded-2xl flex items-center justify-between border-white/5 group hover:bg-white/[0.05] transition-all">
                  <div className="flex items-center gap-5">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center font-black text-xs transition-colors",
                      task.status === 'Completed' ? "bg-green-500/20 text-green-400" : "bg-white/5 text-primary/40"
                    )}>
                      CH {task.chapterNumber}
                    </div>
                    <div>
                      <p className="font-bold text-lg">{task.subjectName}</p>
                      <p className="text-xs text-primary/40 font-medium">{task.duration} mins • Chapter {task.chapterNumber}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
                    task.status === 'Completed' ? "bg-green-500/20 text-green-400" : "bg-white/10 text-primary/40"
                  )}>
                    {task.status}
                  </div>
                </div>
              )) : (
                <div className="glass p-12 rounded-3xl border-dashed border-white/10 text-center">
                  <p className="text-primary/40 font-medium">No tasks scheduled for today. Keep it up!</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Revisions & Activity */}
        <div className="space-y-10">
          {/* Upcoming Revisions */}
          <section>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 opacity-80">
              <span className="text-2xl">🔄</span> Revisions
            </h3>
            <div className="space-y-4">
              {pendingRevisions.slice(0, 4).map(rev => (
                <div key={rev.id} className="glass p-5 rounded-2xl border-white/5 hover:bg-white/[0.05] transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-sm truncate pr-2">{rev.subjectName}</p>
                    <span className="text-[10px] font-black text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-lg uppercase tracking-tighter shrink-0">
                      Rev {rev.revisionNumber}
                    </span>
                  </div>
                  <p className="text-xs text-primary/40 font-medium">
                    Chapter {rev.chapterNumber} • {formatDate(rev.scheduledDate)}
                  </p>
                </div>
              ))}
              {pendingRevisions.length === 0 && (
                <div className="glass p-8 rounded-3xl border-dashed border-white/10 text-center">
                  <p className="text-xs text-primary/40 font-medium">All caught up!</p>
                </div>
              )}
            </div>
          </section>

          {/* Recent Activity */}
          <section>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 opacity-80">
              <span className="text-2xl">⚡</span> Activity
            </h3>
            <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/5">
              {activities.slice(0, 5).map(activity => (
                <div key={activity.id} className="flex gap-4 relative">
                  <div className="w-4 h-4 rounded-full bg-[#050505] border-2 border-white/10 flex-shrink-0 z-10 mt-1" />
                  <div className="min-w-0">
                    <p className="text-sm font-bold leading-tight">{activity.description}</p>
                    <p className="text-[10px] text-primary/30 uppercase font-black mt-1 tracking-wider">
                      {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {activity.xpEarned && ` • +${activity.xpEarned} XP`}
                    </p>
                  </div>
                </div>
              ))}
              {activities.length === 0 && (
                <p className="text-center py-8 text-primary/30 text-xs italic">No activity yet.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
