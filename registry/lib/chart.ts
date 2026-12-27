import { useEffect, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { Easing, useSharedValue, withTiming } from 'react-native-reanimated';

import type { ThemeColor } from '@/lib/use-theme-color';

export type ChartPoint = { x: number; y: number };

const CHART_COLORS: [ThemeColor, ...ThemeColor[]] = [
  '--color-chart-1',
  '--color-chart-2',
  '--color-chart-3',
  '--color-chart-4',
  '--color-chart-5',
];

/** The theme's chart colours in order, starting over after the last one. */
export const chartColor = (index: number) =>
  CHART_COLORS[index % CHART_COLORS.length] ?? CHART_COLORS[0];

export type Axis = {
  /** Turns a value into a distance from the top. */
  y: (value: number) => number;
  ticks: number[];
};

/** The round step (1, 2, 5, 10, 20, 50…) that divides `range` into about `count` parts. */
function roundStep(range: number, count: number) {
  const exact = range / count;
  const power = 10 ** Math.floor(Math.log10(exact));
  const rest = exact / power;
  return power * (rest >= 7.1 ? 10 : rest >= 3.2 ? 5 : rest >= 1.4 ? 2 : 1);
}

/** An axis from 0, or from the lowest negative value, up to a round number above the highest. */
export function createAxis(values: number[], height: number, tickCount = 4): Axis {
  const numbers = values.filter(Number.isFinite);
  const lowest = Math.min(0, ...numbers);
  const highest = Math.max(0, ...numbers);
  // Without any height there would be nothing to divide.
  const step = roundStep(highest - lowest || 1, tickCount);
  const first = Math.floor(lowest / step);
  const last = Math.max(Math.ceil(highest / step), first + 1);

  return {
    y: (value) => height * (1 - (value / step - first) / (last - first)),
    // Multiplying fractions gives numbers such as 0.30000000000000004.
    ticks: Array.from({ length: last - first + 1 }, (_, i) =>
      Number(((first + i) * step).toPrecision(12)),
    ),
  };
}

/** "8k" for 8000 and "1.5M" for 1500000. */
export function formatTick(value: number) {
  const round = (number: number) => String(Math.round(number * 10) / 10);
  if (Math.abs(value) >= 1_000_000) return `${round(value / 1_000_000)}M`;
  if (Math.abs(value) >= 1000) return `${round(value / 1000)}k`;
  return round(value);
}

/** Spreads values over a width: the first at the very start and the last at the very end. */
export function toPoints(values: number[], width: number, axis: Axis): ChartPoint[] {
  const step = values.length > 1 ? width / (values.length - 1) : 0;
  return values.map((value, i) => ({ x: i * step, y: axis.y(value) }));
}

/**
 * How steep the curve is at each point. Steffen's method, which d3 calls `curveMonotoneX`: the curve
 * never swings past the values themselves, so it cannot suggest a peak that is not there.
 */
function slopes(points: ChartPoint[]) {
  const steps = points.slice(1).map((point, i) => {
    const previous = points[i] ?? point;
    const width = point.x - previous.x;
    return { width, slope: width === 0 ? 0 : (point.y - previous.y) / width };
  });

  const inner = points.map((_, i) => {
    const [before, after] = [steps[i - 1], steps[i]];
    if (!before || !after) return 0;
    const average =
      (before.slope * after.width + after.slope * before.width) / (before.width + after.width);
    const limit = Math.min(Math.abs(before.slope), Math.abs(after.slope), Math.abs(average) / 2);
    return (Math.sign(before.slope) + Math.sign(after.slope)) * limit || 0;
  });

  // The two ends have a neighbour on one side only.
  const only = steps[0]?.slope ?? 0;
  return inner.map((slope, i) => {
    if (steps.length === 1) return only;
    if (i === 0) return (3 * only - (inner[1] ?? 0)) / 2;
    if (i === points.length - 1) return (3 * (steps[i - 1]?.slope ?? 0) - (inner[i - 1] ?? 0)) / 2;
    return slope;
  });
}

/** A smooth SVG line through the points. */
export function linePath(points: ChartPoint[]) {
  const steepness = slopes(points);

  return points
    .map((point, i) => {
      const previous = points[i - 1];
      if (!previous) return `M${point.x} ${point.y}`;
      const third = (point.x - previous.x) / 3;
      return `C${previous.x + third} ${previous.y + third * (steepness[i - 1] ?? 0)} ${point.x - third} ${point.y - third * (steepness[i] ?? 0)} ${point.x} ${point.y}`;
    })
    .join('');
}

/** The space between the line and `bottom`. */
export function areaPath(points: ChartPoint[], bottom: number) {
  const [first, last] = [points[0], points.at(-1)];
  return first && last ? `${linePath(points)}L${last.x} ${bottom}L${first.x} ${bottom}Z` : '';
}

/** An SVG needs its width in numbers. Pass `onLayout` to the view around it. */
export function useLayoutWidth() {
  const [width, setWidth] = useState(0);
  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  return [width, onLayout] as const;
}

/** An animated number that starts at 0 and moves to `target` each time that changes. */
export function useGrow(target: number, duration = 500) {
  const value = useSharedValue(0);

  useEffect(() => {
    value.set(withTiming(target, { duration, easing: Easing.inOut(Easing.ease) }));
  }, [duration, target, value]);

  return value;
}
