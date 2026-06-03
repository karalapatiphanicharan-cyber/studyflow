import { useMemo } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area,
  CartesianGrid
} from 'recharts';
import { format, subDays, startOfDay, isSameDay, parseISO } from 'date-fns';
import { usePlannerStore } from '../../store/usePlannerStore';
import { useSubjectStore } from '../../store/useSubjectStore';
import { GlassCard } from '../../components/ui/GlassCard';

const Analytics = () => {
  const tasks = usePlannerStore((state) => state.tasks);
  const subjects = useSubjectStore((state) => state.subjects);

  // 1. Study Hours Trend (Last 7 days)
  const studyHoursTrend = useMemo(() => {
    const last7Days = [...Array(7)].map((_, i) => subDays(startOfDay(new Date()), 6 - i));
    return last7Days.map(date => {
      const dayTasks = tasks.filter(t =>
        t.status === 'Completed' &&
        t.completedAt &&
        isSameDay(parseISO(t.completedAt), date)
      );
      const hours = dayTasks.reduce((acc, t) => acc + t.duration, 0) / 60;
      return {
        name: format(date, 'MMM dd'),
        hours: parseFloat(hours.toFixed(1))
      };
    });
  }, [tasks]);

  // 2. Subject Distribution (Task count per subject)
  const subjectDist = useMemo(() => {
    return subjects.map(s => {
      const subjectTasks = tasks.filter(t => t.subjectId === s.id);
      return {
        name: s.name,
        value: subjectTasks.length
      };
    }).filter(d => d.value > 0);
  }, [subjects, tasks]);

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316'];

  // 3. Weekly Productivity (Completion rate per day)
  const productivityData = useMemo(() => {
    const last7Days = [...Array(7)].map((_, i) => subDays(startOfDay(new Date()), 6 - i));
    return last7Days.map(date => {
      const scheduledToday = tasks.filter(t => isSameDay(parseISO(t.scheduledDate), date)).length;
      const completedToday = tasks.filter(t =>
        t.status === 'Completed' &&
        t.completedAt &&
        isSameDay(parseISO(t.completedAt), date)
      ).length;

      return {
        name: format(date, 'EEE'),
        rate: scheduledToday > 0 ? Math.round((completedToday / scheduledToday) * 100) : 0
      };
    });
  }, [tasks]);

  const totalStudyHours = useMemo(() => {
    return (tasks.reduce((a, b) => a + (b.status === 'Completed' ? b.duration : 0), 0) / 60).toFixed(1);
  }, [tasks]);

  return (
    <div className="space-y-10 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Analytics</h1>
        <p className="text-white/50 text-sm md:text-base font-medium">Detailed insights into your study habits and performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Study Hours Trend */}
        <GlassCard className="h-[450px] flex flex-col border-white/5 bg-white/[0.02] p-8">
          <div className="flex justify-between items-start mb-8">
            <h3 className="text-xl font-bold tracking-tight">Study Hours Trend</h3>
            <div className="text-right">
              <p className="text-2xl font-black">{totalStudyHours}</p>
              <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Total Hours</p>
            </div>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={studyHoursTrend}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fff" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                <XAxis dataKey="name" stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} dx={-10} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                  itemStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="hours" stroke="#fff" fillOpacity={1} fill="url(#colorHours)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Weekly Productivity */}
        <GlassCard className="h-[450px] flex flex-col border-white/5 bg-white/[0.02] p-8">
          <h3 className="text-xl font-bold mb-8 tracking-tight">Daily Completion Rate (%)</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                <XAxis dataKey="name" stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#ffffff30" fontSize={10} tickLine={false} axisLine={false} dx={-10} />
                <Tooltip
                   contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                />
                <Bar dataKey="rate" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Subject Distribution */}
        <GlassCard className="h-[450px] flex flex-col border-white/5 bg-white/[0.02] p-8">
          <h3 className="text-xl font-bold mb-8 tracking-tight">Task Distribution</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectDist}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={10}
                  dataKey="value"
                  stroke="none"
                >
                  {subjectDist.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                   contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Quick Insights */}
        <div className="grid grid-cols-2 gap-6">
          <GlassCard className="flex flex-col items-center justify-center text-center border-white/5 bg-white/[0.02]">
            <p className="text-5xl mb-4 animate-float">📊</p>
            <h4 className="text-4xl font-black tracking-tight">{tasks.filter(t => t.status === 'Completed').length}</h4>
            <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] mt-2">Tasks Mastered</p>
          </GlassCard>
          <GlassCard className="flex flex-col items-center justify-center text-center border-white/5 bg-white/[0.02]">
            <p className="text-5xl mb-4 animate-float" style={{ animationDelay: '1s' }}>🕰️</p>
            <h4 className="text-4xl font-black tracking-tight">{totalStudyHours}</h4>
            <p className="text-[10px] text-white/40 font-black uppercase tracking-[0.2em] mt-2">Hours Logged</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
