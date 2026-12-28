import { useEffect } from 'react';
import { Easing, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';

/**
 * Converts a 0-100 value to the fraction of an outline to draw.
 *
 * The rounded ends stick out by half a stroke each, so a ring at 97% can look closed. Values below
 * 100 stop early enough to leave a visible gap, which has to be larger on shorter outlines.
 */
export function strokeFraction(value: number, strokeWidth: number, length: number) {
  if (!(value > 0)) return 0;
  if (value >= 100) return 1;
  return Math.min(value / 100, 1 - (strokeWidth * 1.25) / length);
}

/**
 * Props for an animated SVG shape that draws itself up to `value` (0 to 100) of its `length`.
 * Give the shape `strokeDasharray={[length, length]}` as well.
 */
export function useStrokeProgress(value: number, strokeWidth: number, length: number) {
  const progress = useSharedValue(0);
  const target = strokeFraction(value, strokeWidth, length);

  useEffect(() => {
    progress.set(withTiming(target, { duration: 500, easing: Easing.inOut(Easing.ease) }));
  }, [progress, target]);

  // One dash as long as the outline, shifted back so only part of it shows.
  return useAnimatedProps(() => ({
    strokeDashoffset: length * (1 - progress.get()),
    // A rounded end would still draw a dot at 0.
    strokeOpacity: progress.get() > 0 ? 1 : 0,
  }));
}
