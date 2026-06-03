import { useEffect, useMemo } from 'react';
import { useAchievementStore } from '../../store/useAchievementStore';
import { checkAchievements } from '../../services/gamification';
import { GlassCard } from '../../components/ui/GlassCard';
import { cn, formatDate } from '../../lib/utils';

const Achievements = () => {
  const achievements = useAchievementStore((state) => state.achievements);

  useEffect(() => {
    // Audit achievements on mount
    checkAchievements();
  }, []);

  const unlockedCount = useMemo(() =>
    achievements.filter(a => !!a.unlockedAt).length,
    [achievements]
  );

  return (
    <div className="space-y-10 pb-20 lg:pb-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-black mb-2 tracking-tight">Achievements</h1>
          <p className="text-white/50 text-sm md:text-base font-medium">Your milestones and academic triumphs</p>
        </div>
        <div className="glass px-8 py-4 rounded-2xl border-white/5 bg-white/[0.03] flex items-center gap-6 shadow-2xl">
          <div className="text-right">
            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-1">Total Unlocked</p>
            <p className="text-3xl font-black tracking-tighter">{unlockedCount} <span className="text-white/20">/ {achievements.length}</span></p>
          </div>
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-yellow-400/20 to-orange-500/20 border border-yellow-500/30 flex items-center justify-center text-3xl shadow-inner">
            🏆
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {achievements.map((achievement) => (
          <GlassCard
            key={achievement.id}
            className={cn(
              "relative flex flex-col items-center text-center p-10 transition-all duration-700 border-white/5 bg-white/[0.01]",
              achievement.unlockedAt
                ? "bg-gradient-to-br from-white/[0.05] to-transparent border-white/20 shadow-2xl scale-100"
                : "grayscale opacity-40 scale-[0.98]"
            )}
            hover={!!achievement.unlockedAt}
          >
            {achievement.unlockedAt && (
              <div className="absolute top-6 right-6 text-[10px] font-black text-green-400 bg-green-500/10 px-3 py-1.5 rounded-full uppercase tracking-widest border border-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                Mastered
              </div>
            )}

            <div className={cn(
              "w-24 h-24 rounded-[2rem] flex items-center justify-center text-5xl mb-8 transition-all duration-700",
              achievement.unlockedAt
                ? "bg-white/10 scale-110 shadow-[0_0_30px_rgba(255,255,255,0.05)] border border-white/10"
                : "bg-white/5 border border-white/5"
            )}>
              <span>
                {achievement.type === 'FIRST_SUBJECT' && '📖'}
                {achievement.type === 'FIRST_TASK' && '⚡'}
                {achievement.type === 'TASKS_7' && '📅'}
                {achievement.type === 'TASKS_25' && '🔥'}
                {achievement.type === 'XP_50' && '💎'}
                {achievement.type === 'XP_100' && '👑'}
                {achievement.type === 'FIRST_REVISION' && '🔄'}
                {achievement.type === 'SUBJECT_FINISHED' && '🎓'}
                {achievement.type === 'PERFECT_WEEK' && '🌟'}
              </span>
            </div>

            <h3 className="text-2xl font-bold mb-3 tracking-tight">{achievement.title}</h3>
            <p className="text-sm text-white/50 mb-8 font-medium leading-relaxed">{achievement.description}</p>

            <div className="mt-auto pt-6 border-t border-white/5 w-full">
              <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-2">Requirement</p>
              <p className="text-xs font-bold text-white/40">{achievement.requirement}</p>
              {achievement.unlockedAt && (
                <p className="text-[10px] text-green-400/50 mt-3 font-black uppercase tracking-tighter">
                  Unlocked on {formatDate(achievement.unlockedAt)}
                </p>
              )}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

export default Achievements;
