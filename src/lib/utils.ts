/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utilitas untuk menggabungkan class Tailwind secara dinamis.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
