import type { ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type CartItemProps = Omit<ViewProps, 'children'> & {
  name: string;
  /** Already formatted, e.g. "$90.00". */
  price: string;
  /** Fills the frame. Pictures without a background look best. */
  image: ReactNode;
  quantity: number;
  /** Makes the quantity a button, for example to change it in a `Sheet`. */
  onQuantityPress?: () => void;
  /** What screen readers say for the quantity. */
  quantityLabel?: string;
  /** One or two letters, such as the size. */
  option?: string;
  onOptionPress?: () => void;
  optionLabel?: string;
};

export function CartItem({
  className,
  image,
  name,
  onOptionPress,
  onQuantityPress,
  option,
  optionLabel = `Size ${option}`,
  price,
  quantity,
  quantityLabel = `Quantity ${quantity}`,
  ...props
}: CartItemProps) {
  return (
    <View className={cn('flex-row items-center', className)} {...props}>
      <View aria-hidden className="h-[125px] w-[105px] overflow-hidden rounded-card bg-picture">
        {image}
      </View>
      <View className="flex-1 gap-2 ps-[18px] pe-3">
        <Text className="leading-6" numberOfLines={2}>
          {name}
        </Text>
        <Text className="font-bold text-lg">{price}</Text>
      </View>
      <View className="gap-2.5">
        <Circle
          accessibilityLabel={quantityLabel}
          className="border border-primary/50 dark:border-[#b7edda]"
          onPress={onQuantityPress}
          textClassName="text-primary"
          text={`${quantity}x`}
        />
        {option ? (
          <Circle
            accessibilityLabel={optionLabel}
            className="bg-primary"
            onPress={onOptionPress}
            textClassName="text-primary-foreground"
            text={option}
          />
        ) : null}
      </View>
    </View>
  );
}

type CircleProps = {
  accessibilityLabel: string;
  className: string;
  onPress?: () => void;
  text: string;
  textClassName: string;
};

function Circle({ className, onPress, text, textClassName, ...props }: CircleProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : 'text'}
      className={cn(
        'h-[30px] min-w-[30px] items-center justify-center rounded-full px-1',
        onPress && 'active:opacity-60',
        className,
      )}
      // As far as they can grow without touching each other.
      hitSlop={{ top: 5, bottom: 5, left: 10, right: 10 }}
      onPress={onPress}
      {...props}
    >
      <Text className={cn('font-bold', textClassName)} variant="caption">
        {text}
      </Text>
    </Pressable>
  );
}
