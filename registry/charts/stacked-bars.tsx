import { Pressable, View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { Text } from '@/components/ui/text';
import { chartColor, useGrow } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type StackedBarsItem = {
  /** Under the bar, e.g. the day of the month. */
  label: string;
  /** Under the label, e.g. the day of the week. */
  detail?: string;
  /** From the bottom up. */
  values: number[];
};

export type StackedBarsProps = Omit<ViewProps, 'children'> & {
  data: StackedBarsItem[];
  /** What each part is, for screen readers, e.g. ["Walking", "Running"]. */
  names?: string[];
  colors?: ThemeColor[];
  /** The value of a full bar. Defaults to a bit more than the highest one. */
  max?: number;
  height?: number;
  /** Makes the bars buttons. */
  onSelect?: (index: number) => void;
  selectedIndex?: number;
};

const GAP = 4;
const DEFAULT_COLORS: ThemeColor[] = ['--color-chart-1', '--color-chart-3', '--color-chart-2'];

export function StackedBars({
  className,
  colors = DEFAULT_COLORS,
  data,
  height = 145,
  max,
  names = [],
  onSelect,
  selectedIndex,
  ...props
}: StackedBarsProps) {
  const totals = data.map(({ values }) => values.reduce((sum, value) => sum + value, 0));
  const parts = Math.max(0, ...data.map(({ values }) => values.length));
  const resolved = useThemeColors(
    Array.from({ length: parts }, (_, i) => colors[i] ?? chartColor(i)),
  );
  const full = max ?? Math.max(...totals, 0) * 1.09;

  return (
    <View className={cn('flex-row justify-between', className)} {...props}>
      {data.map(({ detail, label, values }, i) => (
        <Pressable
          accessibilityLabel={[
            [detail, label].filter(Boolean).join(' '),
            ...values.map((value, part) =>
              [names[part], value].filter((x) => x !== undefined).join(' '),
            ),
          ].join(', ')}
          accessibilityRole={onSelect ? 'button' : 'image'}
          accessibilityState={onSelect ? { selected: i === selectedIndex } : undefined}
          className={cn(
            'min-w-8 items-center rounded-lg',
            onSelect && 'active:opacity-60',
            selectedIndex !== undefined && i !== selectedIndex && 'opacity-50',
          )}
          disabled={!onSelect}
          key={`${label}-${i}`}
          onPress={() => onSelect?.(i)}
        >
          <Stack colors={resolved} height={height} max={full} values={values} />
          <Text className="mt-3.5 font-bold" variant="caption">
            {label}
          </Text>
          {detail ? (
            <Text className="mt-1 text-[10px] text-muted-foreground uppercase">{detail}</Text>
          ) : null}
        </Pressable>
      ))}
    </View>
  );
}

type StackProps = { colors: string[]; height: number; max: number; values: number[] };

function Stack({ colors, height, max, values }: StackProps) {
  const toHeight = (value: number) => (max > 0 ? (Math.max(value, 0) / max) * height : 0);
  const total = Math.min(toHeight(values.reduce((sum, value) => sum + value, 0)), height);
  const grown = useGrow(total);
  const style = useAnimatedStyle(() => ({ height: grown.get() }));

  return (
    <View className="w-2.5 justify-end rounded-full bg-chart-track" style={{ height }}>
      <Animated.View
        style={[
          { flexDirection: 'column-reverse', gap: GAP, overflow: 'hidden', borderRadius: 99 },
          style,
        ]}
      >
        {values.map((value, i) =>
          value > 0 ? (
            <View
              key={i}
              // Each part gives up its share of the gaps, so the top stays at the right height.
              style={{
                flexGrow: value,
                flexBasis: 0,
                borderRadius: 99,
                backgroundColor: colors[i],
              }}
            />
          ) : null,
        )}
      </Animated.View>
    </View>
  );
}
