/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  actionLabel?: string;
  onAction?: () => void;
}

export default function SectionHeader({
  title,
  subtitle,
  icon: Icon,
  actionLabel,
  onAction
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-4 border-l-4 border-accent-teal pl-6">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={20} className="text-accent-teal" />}
          <h2 className="text-2xl font-black text-text-primary tracking-tight">{title}</h2>
        </div>
        {subtitle && <p className="text-sm font-medium text-text-secondary opacity-70">{subtitle}</p>}
      </div>
      {actionLabel && (
        <button 
          onClick={onAction}
          className="text-xs font-black uppercase tracking-widest text-accent-teal hover:opacity-70 transition-opacity"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
