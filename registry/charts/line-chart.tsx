import { useId, useState } from 'react';
import { type GestureResponderEvent, Pressable, View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { ChartPlot } from '@/components/charts/chart-plot';
import { Text } from '@/components/ui/text';
import {
  areaPath,
  type ChartPoint,
  chartColor,
  createAxis,
  linePath,
  toPoints,
  useGrow,
} from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';

export type LineChartSeries = {
  /** Read by screen readers, and shown in the bubble when there is more than one line. */
  label: string;
  data: number[];
  /** Defaults to `--color-chart-1`, `--color-chart-2`, and so on. */
  color?: ThemeColor;
};

export type LineChartSelection = { series: number; index: number };

export type LineChartProps = Omit<ViewProps, 'children'> & {
  /** One line per item, all with the same number of values. */
  series: LineChartSeries[];
  /** One name per value, e.g. "Mon". Read by screen readers together with the value. */
  labels?: string[];
  height?: number;
  /** Fills the space under the lines. */
  area?: boolean;
  /** Lines and numbers behind the chart. */
  grid?: boolean;
  /** The value that has a bubble at first. After that, people choose one by touch. */
  defaultSelected?: LineChartSelection;
  onSelect?: (selection: LineChartSelection) => void;
  formatValue?: (value: number) => string;
  /** For the numbers next to the grid. Defaults to short ones, such as "8k". */
  formatAxis?: (value: number) => string;
};

/** Room above the highest value for the bubble. */
const BUBBLE_SPACE = 40;
const BUBBLE_HEIGHT = 24;
const EDGE = 8;

export function LineChart({
  area = false,
  defaultSelected,
  formatAxis,
  formatValue = (value) => value.toLocaleString('en-US'),
  grid = false,
  height = 170,
  labels,
  onSelect,
  series,
  style,
  ...props
}: LineChartProps) {
  const colors = useThemeColors(series.map(({ color }, i) => color ?? chartColor(i)));
  const [selected, setSelected] = useState(defaultSelected);
  const axis = createAxis(
    series.flatMap(({ data }) => data),
    height,
  );
  const count = Math.max(0, ...series.map(({ data }) => data.length));

  const select = (index: number, touchY: number) => {
    // With several lines, take the one closest to the finger.
    const distance = (i: number) => Math.abs(axis.y(series[i]?.data[index] ?? Infinity) - touchY);
    const nearest = series.reduce((best, _, i) => (distance(i) < distance(best) ? i : best), 0);
    const selection = { series: nearest, index };
    setSelected(selection);
    onSelect?.(selection);
  };

  return (
    <ChartPlot
      axis={axis}
      formatValue={formatAxis}
      grid={grid}
      height={height}
      style={[{ paddingTop: BUBBLE_SPACE, paddingBottom: grid ? 28 : 16 }, style]}
      {...props}
    >
      {(width) => {
        const lines = series.map(({ data }) => toPoints(data, width, axis));
        const point = selected && lines[selected.series]?.[selected.index];
        const value = selected && series[selected.series]?.data[selected.index];

        return (
          <>
            <Lines area={area} colors={colors} height={height} lines={lines} width={width} />
            {point && value !== undefined ? (
              <Bubble
                color={colors[selected.series] ?? 'transparent'}
                onGreen={GREENS.includes(
                  series[selected.series]?.color ?? chartColor(selected.series),
                )}
                point={point}
                text={formatValue(value)}
                width={width}
              />
            ) : null}
            {/* One column to touch per value. Plain rows turn around in right-to-left layouts. */}
            <View className="absolute inset-0 flex-row">
              {Array.from({ length: count }, (_, index) => (
                <Pressable
                  accessibilityLabel={[
                    labels?.[index],
                    ...series.map(({ data, label }) =>
                      data[index] === undefined ? '' : `${label} ${formatValue(data[index])}`,
                    ),
                  ]
                    .filter(Boolean)
                    .join(', ')}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selected?.index === index }}
                  key={index}
                  onPress={(event: GestureResponderEvent) =>
                    select(index, event.nativeEvent?.locationY ?? 0)
                  }
                  // The first and last value lie on the edge, so they get half a column.
                  style={{ flex: index === 0 || index === count - 1 ? 0.5 : 1 }}
                />
              ))}
            </View>
          </>
        );
      }}
    </ChartPlot>
  );
}

type LinesProps = {
  area: boolean;
  colors: string[];
  height: number;
  lines: ChartPoint[][];
  width: number;
};

function Lines({ area, colors, height, lines, width }: LinesProps) {
  // Ids are shared by the whole page on web, and SVG does not accept every sign React uses.
  const id = useId().replace(/\W/g, '');
  const revealed = useGrow(1, 900);
  const reveal = useAnimatedStyle(() => ({ width: revealed.get() * width }));

  return (
    // The drawing itself is always left to right, and is turned around as a whole.
    <View
      className="absolute inset-0 rtl:-scale-x-100"
      pointerEvents="none"
      style={{ direction: 'ltr' }}
    >
      {/* A bit higher than the chart, so that a thick line at the edge is not cut off. */}
      <Animated.View
        style={[{ height: height + EDGE * 2, marginTop: -EDGE, overflow: 'hidden' }, reveal]}
      >
        <Svg
          fill="none"
          height={height + EDGE * 2}
          viewBox={`0 ${-EDGE} ${width} ${height + EDGE * 2}`}
          width={width}
        >
          <Defs>
            {lines.map((_, i) => (
              <LinearGradient id={`${id}-${i}`} key={i} x1="0" x2="0" y1="0" y2="1">
                <Stop offset="0" stopColor={colors[i]} stopOpacity={0.9} />
                <Stop offset="1" stopColor={colors[i]} stopOpacity={0} />
              </LinearGradient>
            ))}
          </Defs>
          {lines.map((points, i) => (
            <Path
              d={area ? areaPath(points, height) : ''}
              fill={area ? `url(#${id}-${i})` : 'none'}
              key={i}
            />
          ))}
          {lines.map((points, i) => (
            <Path
              d={linePath(points)}
              key={i}
              stroke={colors[i]}
              strokeLinecap="round"
              strokeWidth={2}
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}

/** These colours of the theme are too light for white text. */
const GREENS: ThemeColor[] = ['--color-chart-1', '--color-primary', '--color-meadow-300'];

type BubbleProps = {
  color: string;
  onGreen: boolean;
  point: ChartPoint;
  text: string;
  width: number;
};

function Bubble({ color, onGreen, point, text, width }: BubbleProps) {
  // Near an edge the bubble stays inside, and only its little arrow points at the value.
  const half = Math.max(31, text.length * 4 + 11);
  const center = Math.min(Math.max(point.x, half), Math.max(width - half, half));

  return (
    <View aria-hidden className="absolute inset-0" pointerEvents="none">
      <View
        className="absolute items-center justify-center rounded-[8px]"
        style={{
          backgroundColor: color,
          height: BUBBLE_HEIGHT,
          start: center - half,
          top: point.y - BUBBLE_SPACE + 1,
          width: half * 2,
        }}
      >
        <Text
          className={onGreen ? 'text-primary-foreground' : 'text-white'}
          numberOfLines={1}
          variant="small"
        >
          {text}
        </Text>
      </View>
      <View style={{ position: 'absolute', start: point.x - 5, top: point.y - 16 }}>
        <Svg height={5} width={10}>
          <Path d="M0 0H10L5 5Z" fill={color} />
        </Svg>
      </View>
      <View style={{ position: 'absolute', start: point.x - 6, top: point.y - 6 }}>
        <Svg height={12} width={12}>
          <Circle cx={6} cy={6} fill="#ffffff" r={4.5} stroke={color} strokeWidth={2} />
        </Svg>
      </View>
    </View>
  );
}
