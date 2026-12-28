import type { ComponentType } from 'react';
import { View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type CartSummaryProps = Omit<ViewProps, 'children'> & {
  /** Already formatted, e.g. "$180.00". */
  total: string;
  label?: string;
  /** On the green square, such as "FREE". */
  delivery?: string;
  /** Above the delivery text. An icon component. It gets `color` and `size` props. */
  deliveryIcon?: ComponentType<{ color?: string; size?: number }>;
};

/** The total of a cart. It lines up with the `CartItem`s above it. */
export function CartSummary({
  className,
  delivery,
  deliveryIcon: DeliveryIcon,
  label = 'Total:',
  total,
  ...props
}: CartSummaryProps) {
  const [onPrimary] = useThemeColors(['--color-primary-foreground']);

  return (
    <View className={cn('flex-row items-center', className)} {...props}>
      <View className="w-[105px] ps-[18px]">
        {delivery ? (
          <View className="h-[67px] w-[69px] items-center justify-center gap-0.5 rounded-lg bg-primary">
            {DeliveryIcon ? <DeliveryIcon color={onPrimary} size={22} /> : null}
            <Text className="font-bold text-primary-foreground" numberOfLines={1} variant="caption">
              {delivery}
            </Text>
          </View>
        ) : null}
      </View>
      <View
        accessibilityLabel={`${label} ${total}`}
        // Reads the new total when it changes.
        accessibilityLiveRegion="polite"
        accessible
        className="flex-1 gap-1 ps-[18px]"
      >
        <Text className="text-muted-foreground">{label}</Text>
        <Text className="font-bold text-2xl">{total}</Text>
      </View>
    </View>
  );
}
