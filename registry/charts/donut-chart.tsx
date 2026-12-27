import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { chartColor } from '@/lib/chart';
import { useStrokeProgress } from '@/lib/stroke-progress';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export type DonutChartItem = {
  value: number;
  /** Read by screen readers. */
  label?: string;
  /** Defaults to `--color-chart-1`, `--color-chart-2`, and so on. */
  color?: ThemeColor;
};

export type DonutChartProps = Omit<ViewProps, 'children'> & {
  /** Clockwise from the top. */
  data: DonutChartItem[];
  /** What a full circle stands for. Defaults to all values together, which closes the circle. */
  total?: number;
  size?: number;
  strokeWidth?: number;
  trackColor?: ThemeColor;
  /** Shown in the middle. */
  children?: ReactNode;
};

/** Parts of a whole on one ring. For separate goals, use `RingProgress`. */
export function DonutChart({
  children,
  className,
  data,
  size = 98,
  strokeWidth = 8,
  style,
  total,
  trackColor = '--color-chart-track',
  ...props
}: DonutChartProps) {
  const [track = 'transparent', ...colors] = useThemeColors([
    trackColor,
    ...data.map(({ color }, i) => color ?? chartColor(i)),
  ]);
  const values = data.map(({ value }) => Math.max(value, 0));
  const whole = total ?? values.reduce((sum, value) => sum + value, 0);
  const percent = (value: number) => (whole > 0 ? (value / whole) * 100 : 0);

  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  let end = 0;
  const parts = values.map((value, i) => {
    end += percent(value);
    return { color: colors[i] ?? 'transparent', end, empty: value === 0 };
  });

  return (
    <View
      accessibilityLabel={data
        .map(({ label, value }) => `${label ? `${label} ` : ''}${Math.round(percent(value))}%`)
        .join(', ')}
      accessibilityRole="image"
      accessible
      className={cn('items-center justify-center', className)}
      style={[{ width: size, height: size }, style]}
      {...props}
    >
      <Svg height={size} style={{ position: 'absolute' }} width={size}>
        <Circle
          cx={center}
          cy={center}
          fill="none"
          r={radius}
          stroke={track}
          strokeWidth={strokeWidth}
        />
        {/* Every part starts at the top and lies under the one before it. That way each round end
            covers the start of the next part. */}
        {parts
          .map((part, i) =>
            part.empty ? null : (
              <Part
                center={center}
                color={part.color}
                end={part.end}
                // By position, so a changed value animates instead of starting over.
                key={i}
                radius={radius}
                strokeWidth={strokeWidth}
              />
            ),
          )
          .reverse()}
      </Svg>
      {children}
    </View>
  );
}

type PartProps = {
  center: number;
  color: string;
  end: number;
  radius: number;
  strokeWidth: number;
};

function Part({ center, color, end, radius, strokeWidth }: PartProps) {
  const circumference = 2 * Math.PI * radius;
  // Adding fractions can end just below 100, which would leave a gap.
  const animatedProps = useStrokeProgress(end > 99.9 ? 100 : end, strokeWidth, circumference);

  return (
    <AnimatedCircle
      animatedProps={animatedProps}
      cx={center}
      cy={center}
      fill="none"
      r={radius}
      stroke={color}
      strokeDasharray={[circumference, circumference]}
      strokeLinecap="round"
      strokeWidth={strokeWidth}
      transform={`rotate(-90 ${center} ${center})`}
    />
  );
}
