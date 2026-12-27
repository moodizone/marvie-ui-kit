import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { Text } from '@/components/ui/text';
import { useGrow } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type BarsItem = {
  value: number;
  /** A lighter bar behind it, e.g. last month's value. A bar without a value is a day to come. */
  track?: number;
  /** Shown under the bar. With many bars, name only a few of them. */
  label?: string;
  color?: ThemeColor;
};

export type BarsProps = Omit<ViewProps, 'children'> & {
  data: BarsItem[];
  /** The value of a bar with the full height. Defaults to the highest one. */
  max?: number;
  height?: number;
  barWidth?: number;
  color?: ThemeColor;
};

export function Bars({
  barWidth = 3,
  className,
  color = '--color-chart-3',
  data,
  height = 90,
  max = Math.max(...data.flatMap(({ track = 0, value }) => [track, value]), 0),
  ...props
}: BarsProps) {
  const colors = useThemeColors(data.map((item) => item.color ?? color));
  const toHeight = (value: number) =>
    max > 0 ? Math.min(Math.max(value / max, 0), 1) * height : 0;

  return (
    <View
      accessibilityLabel={data
        .map(({ label, value }) => `${label ? `${label}: ` : ''}${value}`)
        .join(', ')}
      accessibilityRole="image"
      accessible
      className={cn('flex-row', className)}
      {...props}
    >
      {data.map(({ label, track, value }, i) => (
        <View className="flex-1 items-center" key={i}>
          <View className="items-center justify-end" style={{ height }}>
            <View
              className="rounded-full bg-chart-track"
              style={{ height: toHeight(track ?? 0), width: barWidth }}
            />
            <Bar color={colors[i]} height={toHeight(value)} width={barWidth} />
          </View>
          {/* Wider than its column, so a name is not cut off when the bars are close together. */}
          <View className="mt-2 h-4 w-10 items-center">
            <Text className="text-muted-foreground" numberOfLines={1} variant="caption">
              {label}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

type BarProps = { color?: string; height: number; width: number };

function Bar({ color, height, width }: BarProps) {
  const grown = useGrow(height);
  const style = useAnimatedStyle(() => ({ height: grown.get() }));

  return (
    <Animated.View
      style={[
        { position: 'absolute', bottom: 0, width, borderRadius: 99, backgroundColor: color },
        style,
      ]}
    />
  );
}
