export type Tone = 'coral' | 'carrot' | 'sunglow' | 'meadow' | 'cobalt' | 'royal';

// Tailwind finds class names by reading this file, so each one is written out in full.

/** The full colour, for white text. */
export const TONE_SOLID: Record<Tone, string> = {
  coral: 'bg-coral-300',
  carrot: 'bg-carrot-300',
  sunglow: 'bg-sunglow-300',
  meadow: 'bg-meadow-300',
  cobalt: 'bg-cobalt-300',
  royal: 'bg-royal-300',
};

/** One step darker, for shapes on top of the full colour. */
export const TONE_DEEP: Record<Tone, string> = {
  coral: 'bg-coral-400',
  carrot: 'bg-carrot-400',
  sunglow: 'bg-sunglow-400',
  meadow: 'bg-meadow-400',
  cobalt: 'bg-cobalt-400',
  royal: 'bg-royal-400',
};

/** A light tint in the light theme and a dark one in the dark theme. */
export const TONE_SOFT: Record<Tone, string> = {
  coral: 'bg-coral-soft',
  carrot: 'bg-carrot-soft',
  sunglow: 'bg-sunglow-soft',
  meadow: 'bg-meadow-soft',
  cobalt: 'bg-cobalt-soft',
  royal: 'bg-royal-soft',
};

export const TONE_TEXT: Record<Tone, string> = {
  coral: 'text-coral-300',
  carrot: 'text-carrot-300',
  sunglow: 'text-sunglow-300',
  meadow: 'text-meadow-300',
  cobalt: 'text-cobalt-300',
  royal: 'text-royal-300',
};

/** The same colour as a variable, for icons and charts. */
export const toneColor = (tone: Tone) => `--color-${tone}-300` as const;
