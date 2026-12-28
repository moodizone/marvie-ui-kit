import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { ChartPlot } from '@/components/charts/chart-plot';
import { type Axis, createAxis, formatTick, useGrow } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';

export type RangeBarsItem = {
  /** The value at the start of the day, hour or month. */
  from: number;
  /** The value at the end. Lower than `from` means it went down. */
  to: number;
  /** Read by screen readers. */
  label?: string;
};

export type RangeBarsProps = Omit<ViewProps, 'children'> & {
  data: RangeBarsItem[];
  height?: number;
  upColor?: ThemeColor;
  downColor?: ThemeColor;
  formatValue?: (value: number) => string;
};

/** From where to where a value went, like the candles in a stock chart. */
export function RangeBars({
  data,
  downColor = '--color-chart-3',
  formatValue = formatTick,
  height = 152,
  style,
  upColor = '--color-chart-1',
  ...props
}: RangeBarsProps) {
  const [up = '', down = ''] = useThemeColors([upColor, downColor]);
  const axis = createAxis(
    data.flatMap(({ from, to }) => [from, to]),
    height,
  );

  return (
    <ChartPlot
      accessibilityLabel={data
        .map(({ from, label, to }) =>
          [label, `${formatValue(from)} – ${formatValue(to)}`].filter(Boolean).join(' '),
        )
        .join(', ')}
      accessibilityRole="image"
      accessible
      axis={axis}
      formatValue={formatValue}
      height={height}
      style={[{ paddingTop: 8, paddingBottom: 28 }, style]}
      {...props}
    >
      {() => (
        <View className="absolute inset-0 flex-row">
          {data.map((item, i) => (
            <View className="flex-1 items-center" key={i}>
              <Range axis={axis} color={item.to >= item.from ? up : down} item={item} />
            </View>
          ))}
        </View>
      )}
    </ChartPlot>
  );
}

const WIDTH = 10;

function Range({ axis, color, item }: { axis: Axis; color: string; item: RangeBarsItem }) {
  const top = axis.y(Math.max(item.from, item.to));
  // At least a dot, for a value that did not change.
  const height = Math.max(axis.y(Math.min(item.from, item.to)) - top, WIDTH);
  const grown = useGrow(1);
  // Grows out of its own middle.
  const style = useAnimatedStyle(() => ({ transform: [{ scaleY: grown.get() }] }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top,
          height,
          width: WIDTH,
          borderRadius: 99,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}
