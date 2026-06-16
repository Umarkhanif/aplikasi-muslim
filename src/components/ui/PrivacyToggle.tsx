/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import { useIslamicStore } from '../../lib/store';
import { cn } from '../../lib/utils';

export default function PrivacyToggle() {
  const { isPrivateMode, togglePrivateMode } = useIslamicStore();

  return (
    <button
      onClick={togglePrivateMode}
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-300 shadow-sm",
        isPrivateMode 
          ? "bg-accent-gold text-white shadow-accent-gold/20" 
          : "bg-white text-text-secondary border border-black/5 hover:bg-gray-50"
      )}
    >
      <motion.div
        animate={{ scale: isPrivateMode ? 1.1 : 1 }}
        className="relative w-4 h-4"
      >
        {isPrivateMode ? <EyeOff size={16} /> : <Eye size={16} />}
      </motion.div>
      <span>{isPrivateMode ? "Mode Privat: Aktif" : "Mode Privat"}</span>
      
      {/* Visual pulse indicator when private */}
      {isPrivateMode && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
      )}
    </button>
  );
}

