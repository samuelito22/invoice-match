import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Keep border widths separate from colour utilities when
// merging classes. Shared with `tv` (lib/tv.ts) so both merge the same way.
export const twMergeConfig = {
  extend: {
    classGroups: {
      'border-w': [{ border: ['line'] }],
      'border-w-x': [{ 'border-x': ['line'] }],
      'border-w-y': [{ 'border-y': ['line'] }],
      'border-w-t': [{ 'border-t': ['line'] }],
      'border-w-r': [{ 'border-r': ['line'] }],
      'border-w-b': [{ 'border-b': ['line'] }],
      'border-w-l': [{ 'border-l': ['line'] }],
      'border-w-s': [{ 'border-s': ['line'] }],
      'border-w-e': [{ 'border-e': ['line'] }],
    },
  },
};

const twMerge = extendTailwindMerge(twMergeConfig);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
