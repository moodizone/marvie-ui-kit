import { View, type ViewProps } from 'react-native';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type HeatmapProps = Omit<ViewProps, 'children'> & {
  /** One value per day, oldest first. */
  data: number[];
  /** The value with the full colour. Defaults to the highest one. */
  max?: number;
  /** Seven gives one column per week. */
  rows?: number;
  color?: ThemeColor;
};

/** Small squares that are darker for higher values. Shows at a glance on which days a lot happened. */
export function Heatmap({
  className,
  color = '--color-chart-1',
  data,
  max = Math.max(0, ...data),
  rows = 7,
  ...props
}: HeatmapProps) {
  const [fill] = useThemeColors([color]);
  const columns = Array.from({ length: Math.ceil(data.length / rows) }, (_, i) =>
    data.slice(i * rows, (i + 1) * rows),
  );

  return (
    <View
      accessibilityLabel={data.join(', ')}
      accessibilityRole="image"
      accessible
      className={cn('flex-row gap-1.5', className)}
      {...props}
    >
      {columns.map((column, i) => (
        <View className="flex-1 gap-1.5" key={i}>
          {Array.from({ length: rows }, (_, row) => {
            const value = column[row];
            if (value === undefined) return <View className="h-4" key={row} />;
            const share = max > 0 ? Math.min(Math.max(value / max, 0), 1) : 0;
            return (
              <View className="h-4 overflow-hidden rounded bg-chart-track" key={row}>
                {/* In four steps: smaller differences cannot be seen anyway. */}
                <View
                  className="flex-1"
                  style={{ backgroundColor: fill, opacity: Math.ceil(share * 4) / 4 }}
                />
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}
