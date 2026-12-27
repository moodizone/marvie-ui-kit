import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Names added by marvie-theme.css, so `cn('shadow-button', 'shadow-none')` keeps only the last one.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['card', 'tile'],
      shadow: ['button', 'card'],
      text: ['display'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
