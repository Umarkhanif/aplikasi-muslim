/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { cn } from '../../lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'card' | 'text' | 'circle';
}

export default function Skeleton({ className, variant = 'text' }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-black/[0.03] border border-black/[0.02]',
        variant === 'card' && 'rounded-4xl h-40 w-full',
        variant === 'text' && 'rounded-xl h-4 w-full',
        variant === 'circle' && 'rounded-full h-12 w-12',
        className
      )}
    />
  );
}
