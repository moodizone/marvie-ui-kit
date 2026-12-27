import { Pressable, View, type ViewProps } from 'react-native';

import { StarIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type RatingProps = Omit<ViewProps, 'children'> & {
  /** 0 to `max`. */
  value: number;
  /** Without it, the stars only show the rating. */
  onValueChange?: (value: number) => void;
  max?: number;
  size?: number;
  getLabel?: (value: number, max: number) => string;
};

export function Rating({
  className,
  getLabel = (value, max) => `${value} of ${max} stars`,
  max = 5,
  onValueChange,
  size = 24,
  value,
  ...props
}: RatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  const star = (n: number) => (
    <StarIcon color={n <= value ? '--color-sunglow-300' : '--color-chart-track'} size={size} />
  );

  if (!onValueChange) {
    return (
      <View
        accessibilityLabel={getLabel(value, max)}
        accessibilityRole="image"
        accessible
        className={cn('flex-row gap-1', className)}
        {...props}
      >
        {stars.map((n) => (
          <View key={n}>{star(n)}</View>
        ))}
      </View>
    );
  }

  return (
    <View accessibilityRole="radiogroup" className={cn('flex-row', className)} {...props}>
      {stars.map((n) => (
        <Pressable
          accessibilityLabel={getLabel(n, max)}
          accessibilityRole="radio"
          accessibilityState={{ checked: n === value }}
          className="p-2 active:opacity-60"
          key={n}
          onPress={() => onValueChange(n)}
        >
          {star(n)}
        </Pressable>
      ))}
    </View>
  );
}
