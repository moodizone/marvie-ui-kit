import { View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { chartColor } from '@/lib/chart';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type LegendItem = {
  label: string;
  /** Shown at the end of the row, e.g. "45%". Only in the `list` variant. */
  value?: string;
  /** Defaults to `--color-chart-1`, `--color-chart-2`, and so on, like the charts. */
  color?: ThemeColor;
};

export type LegendProps = Omit<ViewProps, 'children'> & {
  items: LegendItem[];
  /** Rows under each other, or small dots next to each other. */
  variant?: 'list' | 'inline';
  /** For a card that has another colour than usual. */
  labelClassName?: string;
};

/** Explains the colours of a chart. */
export function Legend({
  className,
  items,
  labelClassName,
  variant = 'list',
  ...props
}: LegendProps) {
  const colors = useThemeColors(items.map(({ color }, i) => color ?? chartColor(i)));
  const inline = variant === 'inline';

  return (
    <View
      className={cn(inline ? 'flex-row flex-wrap gap-x-6 gap-y-1' : 'gap-2', className)}
      {...props}
    >
      {items.map(({ label, value }, i) => (
        <View
          accessible
          className={cn('flex-row items-center', inline ? 'gap-[7px]' : 'gap-[9px]')}
          key={label}
        >
          <View
            className={inline ? 'h-1.5 w-1.5 rounded-full' : 'h-2.5 w-[15px] rounded-full'}
            style={{ backgroundColor: colors[i] }}
          />
          <Text
            className={cn(
              inline ? 'font-semibold' : 'shrink text-muted-foreground',
              labelClassName,
            )}
            variant={inline ? 'caption' : 'small'}
          >
            {label}
          </Text>
          {value && !inline ? (
            <Text className="ms-auto font-semibold" variant="small">
              {value}
            </Text>
          ) : null}
        </View>
      ))}
    </View>
  );
}
