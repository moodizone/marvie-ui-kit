import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import Svg, { Line } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { type Axis, formatTick, useLayoutWidth } from '@/lib/chart';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

/** Room for half a label above the highest line and below the lowest. */
const LABEL = 16;

export type ChartPlotProps = Omit<ViewProps, 'children'> & {
  /** From `createAxis`, with the same height. */
  axis: Axis;
  height: number;
  /** Lines and numbers behind the chart. */
  grid?: boolean;
  formatValue?: (value: number) => string;
  /** Draws the chart, once the width is known. */
  children: (width: number) => ReactNode;
};

/** The numbers along the side, the lines behind a chart, and the space to draw it in. */
export function ChartPlot({
  axis,
  children,
  className,
  formatValue = formatTick,
  grid = true,
  height,
  ...props
}: ChartPlotProps) {
  const [width, onLayout] = useLayoutWidth();
  const [border] = useThemeColors(['--color-border']);

  return (
    <View className={cn('flex-row', className)} {...props}>
      {grid ? (
        <View aria-hidden className="w-[34px]" style={{ height }}>
          {axis.ticks.map((tick) => (
            // Not on the text itself: on web, text picks its own direction and would switch sides.
            <View className="absolute start-0" key={tick} style={{ top: axis.y(tick) - LABEL / 2 }}>
              <Text className="text-muted-foreground leading-4" variant="caption">
                {formatValue(tick)}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
      <View className="flex-1" onLayout={onLayout} style={{ height }} testID="chart-plot">
        {grid && width > 0 ? (
          <View className="absolute inset-0 rtl:-scale-x-100" pointerEvents="none">
            <Svg height={height} style={{ overflow: 'visible' }} width={width}>
              {axis.ticks.map((tick) => (
                <Line
                  key={tick}
                  stroke={border}
                  strokeDasharray={[6, 6]}
                  x1={0}
                  x2={width}
                  y1={axis.y(tick)}
                  y2={axis.y(tick)}
                />
              ))}
            </Svg>
          </View>
        ) : null}
        {width > 0 ? children(width) : null}
      </View>
    </View>
  );
}
