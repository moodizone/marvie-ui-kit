import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { useGrow } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type DivergingBarsItem = {
  /** Drawn upwards from the middle. */
  up: number;
  /** Drawn downwards from the middle. Also a positive number. */
  down: number;
  upColor?: ThemeColor;
  downColor?: ThemeColor;
  /** In the colour of the background, e.g. for the hours outside the chosen ones. */
  muted?: boolean;
  /** Read by screen readers. */
  label?: string;
};

export type DivergingBarsProps = Omit<ViewProps, 'children'> & {
  data: DivergingBarsItem[];
  height?: number;
  barWidth?: number;
  /** What the two directions are, for screen readers. */
  names?: { up: string; down: string };
};

/** Two values per bar, one above and one below the middle: in and out, or gained and lost. */
export function DivergingBars({
  barWidth = 3,
  className,
  data,
  height = 88,
  names = { up: 'up', down: 'down' },
  style,
  ...props
}: DivergingBarsProps) {
  const colors = useThemeColors(
    data.flatMap(({ downColor, muted, upColor }) =>
      muted
        ? ['--color-chart-track', '--color-chart-track']
        : [upColor ?? '--color-chart-1', downColor ?? '--color-chart-3'],
    ),
  );
  const highest = (side: 'up' | 'down') => Math.max(0, ...data.map((item) => item[side]));
  const [up, down] = [highest('up'), highest('down')];
  const scale = up + down > 0 ? height / (up + down) : 0;

  return (
    <View
      accessibilityLabel={data
        .filter(({ muted }) => !muted)
        .map((item) =>
          [item.label, `${names.up} ${item.up}`, `${names.down} ${item.down}`]
            .filter(Boolean)
            .join(' '),
        )
        .join(', ')}
      accessibilityRole="image"
      accessible
      className={cn('flex-row justify-between', className)}
      style={[{ height }, style]}
      {...props}
    >
      {data.map((item, i) => {
        const [upColor, downColor] = [colors[i * 2], colors[i * 2 + 1]];
        // Two colours, or two muted halves, are kept apart. One colour is a single line.
        const gap = upColor === downColor ? 0 : 2;
        const top = (up - item.up) * scale;
        const middle = up * scale;

        return (
          <Column key={i} origin={middle}>
            <View
              style={{
                position: 'absolute',
                top,
                height: Math.max(middle - top - gap, 0),
                width: barWidth,
                backgroundColor: upColor,
                borderTopStartRadius: 9,
                borderTopEndRadius: 9,
                borderBottomStartRadius: gap ? 9 : 0,
                borderBottomEndRadius: gap ? 9 : 0,
              }}
            />
            <View
              style={{
                position: 'absolute',
                top: middle + gap,
                height: Math.max(item.down * scale - gap, 0),
                width: barWidth,
                backgroundColor: downColor,
                borderBottomStartRadius: 9,
                borderBottomEndRadius: 9,
                borderTopStartRadius: gap ? 9 : 0,
                borderTopEndRadius: gap ? 9 : 0,
              }}
            />
          </Column>
        );
      })}
    </View>
  );
}

/** Grows from the middle line in both directions. */
function Column({ children, origin }: ViewProps & { origin: number }) {
  const grown = useGrow(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: grown.get() }] }));

  return (
    <Animated.View
      style={[{ alignItems: 'center', flex: 1, transformOrigin: ['50%', origin, 0] }, style]}
    >
      {children}
    </Animated.View>
  );
}
