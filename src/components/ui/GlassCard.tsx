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
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
      className={cn(
        "glass rounded-2xl p-6 overflow-hidden relative transition-all duration-300",
        className
      )}
    >
      {/* Subtle glare effect */}
      <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-white/5 rotate-45 pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
