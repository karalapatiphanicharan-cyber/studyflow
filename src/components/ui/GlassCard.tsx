import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard = ({ children, className, hover = true }: GlassCardProps) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01, transition: { duration: 0.3 } } : {}}
      className={cn(
        "glass rounded-[2rem] p-8 overflow-hidden relative",
        className
      )}
    >
      {/* Premium subtle light leak */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-white/[0.02] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-white/[0.01] blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
