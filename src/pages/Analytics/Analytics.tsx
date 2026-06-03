import { useMemo } from 'react';
import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area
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

  // 2. Subject Distribution
  const subjectDist = useMemo(() => {
    return subjects.map(s => {
      const subjectTasks = tasks.filter(t => t.subjectId === s.id);
      return {
        name: s.name,
        value: subjectTasks.length
      };
    }).filter(d => d.value > 0);
  }, [subjects, tasks]);

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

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

  return (
    <div className="space-y-8 pb-20 lg:pb-0">
      <div>
        <h1 className="text-3xl md:text-4xl font-black mb-2">Analytics</h1>
        <p className="text-white/50 text-sm md:text-base font-medium">Detailed insights into your study habits and performance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Study Hours Trend */}
        <GlassCard className="h-[400px] flex flex-col border-white/5">
          <h3 className="text-lg font-bold mb-6">Study Hours Trend</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={studyHoursTrend}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="hours" stroke="#fff" fillOpacity={1} fill="url(#colorHours)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Weekly Productivity */}
        <GlassCard className="h-[400px] flex flex-col border-white/5">
          <h3 className="text-lg font-bold mb-6">Completion Rate (%)</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productivityData}>
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                   contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
                <Bar dataKey="rate" fill="#8884d8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Subject Distribution */}
        <GlassCard className="h-[400px] flex flex-col border-white/5">
          <h3 className="text-lg font-bold mb-6">Task Distribution</h3>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subjectDist}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {subjectDist.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                   contentStyle={{ backgroundColor: '#111', border: '1px solid #ffffff10', borderRadius: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Info Card */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="flex flex-col items-center justify-center text-center border-white/5">
            <p className="text-4xl mb-3 animate-float">🔥</p>
            <h4 className="text-3xl font-black">{tasks.filter(t => t.status === 'Completed').length}</h4>
            <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mt-1">Total Tasks</p>
          </GlassCard>
          <GlassCard className="flex flex-col items-center justify-center text-center border-white/5">
            <p className="text-4xl mb-3 animate-float" style={{ animationDelay: '1s' }}>⚡</p>
            <h4 className="text-3xl font-black">
              {(tasks.reduce((a, b) => a + (b.status === 'Completed' ? b.duration : 0), 0) / 60).toFixed(0)}
            </h4>
            <p className="text-[10px] text-white/40 font-black uppercase tracking-widest mt-1">Hours Studied</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
