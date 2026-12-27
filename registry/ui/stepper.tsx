import { View, type ViewProps } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { MinusIcon, PlusIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type StepperProps = Omit<ViewProps, 'children'> & {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  formatValue?: (value: number) => string;
  decreaseLabel?: string;
  increaseLabel?: string;
};

/** A number with a minus and a plus button. */
export function Stepper({
  className,
  decreaseLabel = 'One less',
  formatValue = String,
  increaseLabel = 'One more',
  max = Number.POSITIVE_INFINITY,
  min = 0,
  onValueChange,
  step = 1,
  value,
  ...props
}: StepperProps) {
  return (
    <View className={cn('flex-row items-center gap-5', className)} {...props}>
      <IconButton
        accessibilityLabel={decreaseLabel}
        disabled={value <= min}
        icon={MinusIcon}
        onPress={() => onValueChange(Math.max(value - step, min))}
        size="sm"
      />
      <Text accessibilityLiveRegion="polite" className="min-w-7 text-center" variant="title">
        {formatValue(value)}
      </Text>
      <IconButton
        accessibilityLabel={increaseLabel}
        disabled={value >= max}
        icon={PlusIcon}
        onPress={() => onValueChange(Math.min(value + step, max))}
        size="sm"
      />
    </View>
  );
}
