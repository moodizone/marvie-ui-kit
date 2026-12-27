import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { useStrokeProgress } from '@/lib/stroke-progress';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const AnimatedPath = Animated.createAnimatedComponent(Path);

/** Degrees. The gauge is a circle that is open at the bottom. */
const START = -145;
const SWEEP = 290;

/** A part of a circle, clockwise. 0 degrees is the top. */
export function arcPath(center: number, radius: number, from: number, to: number) {
  const point = (degrees: number) => {
    const angle = (degrees * Math.PI) / 180;
    return `${center + radius * Math.sin(angle)} ${center - radius * Math.cos(angle)}`;
  };
  return `M${point(from)}A${radius} ${radius} 0 ${to - from > 180 ? 1 : 0} 1 ${point(to)}`;
}

const clamp = (value: number) => Math.min(Math.max(value, 0), 100) || 0;

export type GaugeProps = Omit<ViewProps, 'children'> & {
  /** 0 to 100. */
  value: number;
  /** 0 to 100. Drawn as a thin line that goes on after the thick one, e.g. a goal or a forecast. */
  target?: number;
  /** Read by screen readers, e.g. "Weekly progress". */
  label?: string;
  size?: number;
  color?: ThemeColor;
  targetColor?: ThemeColor;
  /** Shows the part that is left. The design leaves it out. */
  trackColor?: ThemeColor;
  /** Shown in the middle instead of the percentage. */
  children?: ReactNode;
};

export function Gauge({
  children,
  className,
  color = '--color-chart-2',
  label,
  size = 98,
  style,
  target,
  targetColor = '--color-chart-3',
  trackColor = 'transparent',
  value,
  ...props
}: GaugeProps) {
  const [main = '', goal = '', track = ''] = useThemeColors([color, targetColor, trackColor]);
  const now = clamp(value);
  const next = clamp(target ?? 0);

  const thick = size * 0.17;
  const thin = size * 0.062;
  const radius = (size - thick) / 2;
  const at = (percent: number) => START + (SWEEP * percent) / 100;
  // The thin line starts on top of the thick one, so the two look connected.
  const goalStart = Math.max(now - 8, 0);

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(now) }}
      accessible
      className={cn('items-center justify-center', className)}
      style={[{ width: size, height: size }, style]}
      {...props}
    >
      <Svg fill="none" height={size} style={{ position: 'absolute' }} width={size}>
        <Path
          d={arcPath(size / 2, radius, START, START + SWEEP)}
          stroke={track}
          strokeLinecap="round"
          strokeWidth={thick}
        />
        <Arc
          color={main}
          d={arcPath(size / 2, radius, START, START + SWEEP)}
          length={(radius * SWEEP * Math.PI) / 180}
          strokeWidth={thick}
          value={now}
        />
        {next > now ? (
          <Arc
            color={goal}
            d={arcPath(size / 2, radius, at(goalStart), at(next))}
            length={(radius * SWEEP * (next - goalStart) * Math.PI) / 100 / 180}
            strokeWidth={thin}
            value={100}
          />
        ) : null}
      </Svg>
      {children ?? <Text className="font-bold text-sm">{`${Math.round(now)}%`}</Text>}
    </View>
  );
}

type ArcProps = { color: string; d: string; length: number; strokeWidth: number; value: number };

function Arc({ color, d, length, strokeWidth, value }: ArcProps) {
  const animatedProps = useStrokeProgress(value, strokeWidth, length);

  return (
    <AnimatedPath
      animatedProps={animatedProps}
      d={d}
      stroke={color}
      strokeDasharray={[length, length]}
      strokeLinecap="round"
      strokeWidth={strokeWidth}
    />
  );
}
