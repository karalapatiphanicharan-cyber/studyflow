import React from 'react';
import { cn } from '../../lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  emoji: string;
  className?: string;
}

export const StatCard = ({ label, value, subValue, emoji, className }: StatCardProps) => {
  return (
    <div className={cn("glass p-6 rounded-2xl border-white/5 relative overflow-hidden group", className)}>
      <div className="absolute -right-2 -top-2 text-4xl opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all">
        {emoji}
      </div>
      <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">{label}</p>
      <div className="flex items-baseline gap-2">
        <h4 className="text-3xl font-black">{value}</h4>
        {subValue && <span className="text-xs text-white/30 font-medium">{subValue}</span>}
      </div>
    </div>
  );
};
