import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAchievementStore } from '../../store/useAchievementStore';
import { checkAchievements } from '../../services/gamification';
import { GlassCard } from '../../components/ui/GlassCard';
import { cn, formatDate } from '../../lib/utils';

const Achievements = () => {
  const { achievements } = useAchievementStore();

  useEffect(() => {
    // Check for any new achievements when visiting the page
    checkAchievements();
  }, []);

  const unlockedCount = achievements.filter(a => !!a.unlockedAt).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black mb-2">Achievements</h1>
          <p className="text-white/50">Your milestones and academic triumphs</p>
        </div>
        <div className="glass px-6 py-3 rounded-2xl border-white/5 bg-white/5 flex items-center gap-4">
          <div className="text-right">
            <p className="text-[10px] font-bold text-white/40 uppercase">Unlocked</p>
            <p className="text-xl font-black">{unlockedCount} / {achievements.length}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xl">
            🏆
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <GlassCard
            key={achievement.id}
            className={cn(
              "relative flex flex-col items-center text-center p-8 transition-all duration-500",
              achievement.unlockedAt
                ? "bg-gradient-to-br from-white/10 to-transparent border-white/20"
                : "bg-black/40 grayscale opacity-60 border-white/5"
            )}
            hover={!!achievement.unlockedAt}
          >
            {achievement.unlockedAt && (
              <div className="absolute top-4 right-4 text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded-full uppercase tracking-tighter">
                Unlocked
              </div>
            )}

            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center text-4 mb-6 transition-transform duration-500",
              achievement.unlockedAt ? "bg-white/10 scale-110 shadow-2xl shadow-white/5" : "bg-white/5"
            )}>
              <span className="text-4xl">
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

            <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
            <p className="text-sm text-white/60 mb-4">{achievement.description}</p>

            <div className="mt-auto pt-4 border-t border-white/5 w-full">
              <p className="text-[10px] font-bold text-white/30 uppercase mb-1">Requirement</p>
              <p className="text-xs font-medium text-white/50">{achievement.requirement}</p>
              {achievement.unlockedAt && (
                <p className="text-[10px] text-white/30 mt-2 italic">
                  Achieved on {formatDate(achievement.unlockedAt)}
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
