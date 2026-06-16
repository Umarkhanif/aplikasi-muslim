/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from 'react';
import { motion, type HTMLMotionProps } from 'motion/react';
import { cn } from '../../lib/utils';

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glow?: 'teal' | 'gold' | 'indigo' | 'none';
  hoverEffect?: boolean;
}

export default function GlassCard({
  children,
  className,
  glow = 'none',
  hoverEffect = true,
  ...props
}: GlassCardProps) {
  const glowStyles = {
    teal: 'shadow-[0_32px_64px_-20px_rgba(13,148,136,0.12)] border-accent-teal/10 hover:border-accent-teal/30',
    gold: 'shadow-[0_32px_64px_-20px_rgba(180,83,9,0.12)] border-accent-gold/10 hover:border-accent-gold/30',
    indigo: 'shadow-[0_32px_64px_-20px_rgba(67,56,202,0.12)] border-accent-indigo/10 hover:border-accent-indigo/30',
    none: 'shadow-premium border-black/[0.04]',
  };

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -8, scale: 1.005, transition: { type: "spring", stiffness: 400, damping: 30 } } : undefined}
      whileTap={hoverEffect ? { scale: 0.99 } : undefined}
      className={cn(
        'glass rounded-4xl md:rounded-5xl overflow-hidden transition-all duration-500',
        glowStyles[glow],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

