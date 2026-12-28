import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { useGrow } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type ProgressBarProps = Omit<ViewProps, 'children'> & {
  /** 0 to 100. */
  value: number;
  /** Read by screen readers. */
  label?: string;
  color?: ThemeColor;
};

export function ProgressBar({
  className,
  color = '--color-primary',
  label,
  value,
  ...props
}: ProgressBarProps) {
  const [fill] = useThemeColors([color]);
  const now = Math.min(Math.max(value, 0), 100) || 0;
  const width = useGrow(now);
  const style = useAnimatedStyle(() => ({ width: `${width.get()}%` }));

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(now) }}
      accessible
      className={cn('h-[9px] overflow-hidden rounded-full bg-chart-track', className)}
      {...props}
    >
      <Animated.View style={[{ height: '100%', borderRadius: 99, backgroundColor: fill }, style]} />
    </View>
  );
}
