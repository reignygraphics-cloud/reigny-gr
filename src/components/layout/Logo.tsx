
import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function Logo({ className, size = 'md', showTagline = true }: LogoProps) {
  const sizes = {
    sm: { icon: 'h-8 w-8', text: 'text-2xl', tagline: 'text-[0.5rem]' },
    md: { icon: 'h-12 w-12', text: 'text-4xl', tagline: 'text-[0.7rem]' },
    lg: { icon: 'h-24 w-24', text: 'text-7xl', tagline: 'text-[0.9rem]' },
  };

  return (
    <div className={cn("flex flex-col items-start leading-none", className)}>
      <div className="flex items-center gap-4">
        <div className={cn("relative transition-all duration-500", sizes[size].icon)}>
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-xl">
            <path d="M50 5L95 50L50 95L5 50L50 5Z" fill="#FFD000" />
            <path d="M50 5V50H95L50 5Z" fill="black" fillOpacity="0.2" />
            <path d="M50 95V50H5L50 95Z" fill="black" fillOpacity="0.2" />
            <line x1="50" y1="5" x2="50" y2="95" stroke="black" strokeWidth="2" strokeOpacity="0.3" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="black" strokeWidth="2" strokeOpacity="0.3" />
          </svg>
        </div>
        <span className={cn(
          "font-black font-headline tracking-tighter text-primary drop-shadow-[0_4px_10px_rgba(255,208,0,0.4)]",
          sizes[size].text
        )}>
          REIGNY
        </span>
      </div>
      {showTagline && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={cn(
            "font-black tracking-[0.3em] text-white/70 uppercase mt-2 pl-[4.5rem]",
            sizes[size].tagline
          )}
        >
          Visual Engineering
        </motion.span>
      )}
    </div>
  );
}

import { motion } from 'framer-motion';
