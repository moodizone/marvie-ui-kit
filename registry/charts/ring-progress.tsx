import { type ReactNode, useEffect } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const CHART_COLORS: ThemeColor[] = [
  '--color-chart-1',
  '--color-chart-2',
  '--color-chart-3',
  '--color-chart-4',
  '--color-chart-5',
];

/**
 * Converts a 0-100 value to the fraction of the ring to draw.
 *
 * The rounded ends stick out by half a stroke each, so a ring at 97% can look closed. Values below
 * 100 stop early enough to leave a visible gap, which has to be larger on smaller rings.
 */
export function ringFraction(value: number, strokeWidth: number, circumference: number) {
  if (!(value > 0)) return 0;
  if (value >= 100) return 1;
  return Math.min(value / 100, 1 - (strokeWidth * 1.25) / circumference);
}

export type RingProgressItem = {
  /** 0 to 100. */
  value: number;
  /** Read by screen readers, e.g. "Steps". */
  label?: string;
  /** Defaults to `--color-chart-1`, `--color-chart-2`, and so on. */
  color?: ThemeColor;
};

export type RingProgressProps = Omit<ViewProps, 'children'> & {
  /** One ring per item, from the outside in. */
  data: RingProgressItem[];
  size?: number;
  strokeWidth?: number;
  /** Space between rings. */
  gap?: number;
  trackColor?: ThemeColor;
  /** Shown in the middle. */
  children?: ReactNode;
};

export function RingProgress({
  children,
  className,
  data,
  gap = 8,
  size = 98,
  strokeWidth = 8,
  style,
  trackColor = '--color-chart-track',
  ...props
}: RingProgressProps) {
  const [track = 'transparent', ...colors] = useThemeColors([
    trackColor,
    ...data.map((item, i) => item.color ?? (CHART_COLORS[i % CHART_COLORS.length] as ThemeColor)),
  ]);

  const summary = data
    .map(({ label, value }) => `${label ? `${label} ` : ''}${Math.round(value)}%`)
    .join(', ');

  return (
    <View
      accessible
      accessibilityLabel={summary}
      accessibilityRole="image"
      className={cn('items-center justify-center', className)}
      style={[{ width: size, height: size }, style]}
      {...props}
    >
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        {data.map((item, i) => {
          const radius = (size - strokeWidth) / 2 - i * (strokeWidth + gap);
          if (radius <= 0) return null;

          return (
            <Ring
              // By position, so a changed value animates instead of starting over.
              key={i}
              center={size / 2}
              color={colors[i] ?? 'transparent'}
              radius={radius}
              strokeWidth={strokeWidth}
              trackColor={track}
              value={item.value}
            />
          );
        })}
      </Svg>
      {children}
    </View>
  );
}

type RingProps = {
  center: number;
  color: string;
  radius: number;
  strokeWidth: number;
  trackColor: string;
  value: number;
};

function Ring({ center, color, radius, strokeWidth, trackColor, value }: RingProps) {
  const circumference = 2 * Math.PI * radius;
  const progress = useSharedValue(0);

  const target = ringFraction(value, strokeWidth, circumference);

  useEffect(() => {
    progress.set(withTiming(target, { duration: 500, easing: Easing.inOut(Easing.ease) }));
  }, [progress, target]);

  // One dash as long as the ring, shifted back so only part of it shows.
  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.get()),
    // A rounded end would still draw a dot at 0.
    strokeOpacity: progress.get() > 0 ? 1 : 0,
  }));

  const shared = { cx: center, cy: center, r: radius, fill: 'none', strokeWidth };

  return (
    <>
      <Circle {...shared} stroke={trackColor} />
      <AnimatedCircle
        {...shared}
        animatedProps={animatedProps}
        stroke={color}
        strokeDasharray={[circumference, circumference]}
        strokeLinecap="round"
        // Circles start at 3 o'clock; charts start at 12.
        transform={`rotate(-90 ${center} ${center})`}
      />
    </>
  );
}
