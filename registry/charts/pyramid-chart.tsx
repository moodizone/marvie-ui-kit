import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Line, Path } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { useGrow, useLayoutWidth } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type PyramidChartItem = {
  label: string;
  /** Shown on the layer, e.g. "42%". */
  value: string;
  /** At the end of the dashed line: an emoji or an icon. */
  icon?: ReactNode;
};

export type PyramidChartProps = Omit<ViewProps, 'children'> & {
  /** From the top down, two to six layers. */
  data: PyramidChartItem[];
  color?: ThemeColor;
  /** The colour of the card behind it, which the lower layers are mixed with. */
  backgroundColor?: ThemeColor;
};

const TOP = 60;
const LAYER = 40;
/** Half the width gained per pixel down. */
const SLOPE = 0.5;
/** How far above the drawing the sides would meet without the round top. */
const APEX = 22;
/** How much the bottom of a layer hangs through. */
const SAG = 0.14;
/** Room for that below the last layer. */
const BOTTOM = 18;

/** A triangle with a round top and corners, and a bottom that hangs through a little. */
export function layerPath(center: number, bottom: number) {
  const half = (bottom + APEX) * SLOPE;
  const length = Math.hypot(half, bottom + APEX);
  const [dx, dy] = [half / length, (bottom + APEX) / length];
  const tip = 54;
  const corner = Math.min(30, half * 0.75);
  const [right, left] = [center + half, center - half];
  // The corners end in the direction the bottom starts in, so there is no kink between them.
  const edge = bottom + SAG * corner;

  return [
    `M${center - dx * tip} ${dy * tip - APEX}`,
    `Q${center} ${-APEX} ${center + dx * tip} ${dy * tip - APEX}`,
    `L${right - dx * corner} ${bottom - dy * corner}`,
    `Q${right} ${bottom} ${right - corner} ${edge}`,
    `Q${center} ${bottom + SAG * half} ${left + corner} ${edge}`,
    `Q${left} ${bottom} ${left + dx * corner} ${bottom - dy * corner}`,
    'Z',
  ].join('');
}

/** Layers that get wider: the bottom one is the base for the rest. Their size does not follow the value. */
export function PyramidChart({
  backgroundColor = '--color-card',
  className,
  color = '--color-chart-1',
  data,
  ...props
}: PyramidChartProps) {
  const [width, onLayout] = useLayoutWidth();
  const [fill, background, border] = useThemeColors([color, backgroundColor, '--color-border']);
  const bottomOf = (index: number) => TOP + index * LAYER;
  const height = bottomOf(data.length - 1) + BOTTOM;
  const halfAt = (y: number) => (y + APEX) * SLOPE;
  const pyramid = halfAt(bottomOf(data.length - 1)) * 2;
  const hasIcons = data.some(({ icon }) => icon);
  const center = hasIcons ? pyramid / 2 : Math.max(width, pyramid) / 2;
  const grown = useGrow(1, 700);
  const style = useAnimatedStyle(() => ({
    opacity: grown.get(),
    transform: [{ scale: 0.85 + grown.get() * 0.15 }],
  }));

  return (
    <View
      accessibilityLabel={data.map(({ label, value }) => `${label} ${value}`).join(', ')}
      accessibilityRole="image"
      accessible
      className={className}
      onLayout={onLayout}
      {...props}
    >
      <View style={{ height }}>
        {width > 0 ? (
          <Animated.View style={[{ position: 'absolute', inset: 0 }, style]}>
            <View className="absolute inset-0 rtl:-scale-x-100">
              <Svg height={height} width={width}>
                {hasIcons
                  ? data.map(({ label }, i) => {
                      const y = bottomOf(i) - LAYER * 0.72;
                      return (
                        <Line
                          key={label}
                          stroke={border}
                          strokeDasharray={[6, 6]}
                          x1={center + halfAt(y) + 8}
                          x2={width - 40}
                          y1={y}
                          y2={y}
                        />
                      );
                    })
                  : null}
                {data
                  .map(({ label }, i) => {
                    const d = layerPath(center, bottomOf(i));
                    return [
                      // An empty layer first, or the colours of the layers below would shine through.
                      <Path d={d} fill={background} key={`${label}-back`} />,
                      <Path d={d} fill={fill} fillOpacity={1 - i * 0.19} key={label} />,
                    ];
                  })
                  .reverse()}
              </Svg>
            </View>
            {data.map(({ icon, label, value }, i) => (
              <View className="absolute inset-x-0" key={label} style={{ top: bottomOf(i) - 25 }}>
                <View className="absolute items-center" style={{ start: center - 40, width: 80 }}>
                  <Text
                    className={cn('font-bold', i < 3 ? 'text-white' : undefined)}
                    style={i < 3 ? undefined : { color: fill }}
                    variant="small"
                  >
                    {value}
                  </Text>
                </View>
                <View className="absolute end-0 w-6 items-center" style={{ top: -12 }}>
                  {typeof icon === 'string' ? <Text variant="small">{icon}</Text> : icon}
                </View>
              </View>
            ))}
          </Animated.View>
        ) : null}
      </View>
    </View>
  );
}
