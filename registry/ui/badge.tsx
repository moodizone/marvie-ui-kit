import { View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type BadgeProps = Omit<ViewProps, 'children'> & {
  count: number;
  /** Higher numbers are shown as "99+". */
  max?: number;
};

/** A small count, such as the number of new messages. */
export function Badge({ className, count, max = 99, ...props }: BadgeProps) {
  return (
    <View
      className={cn(
        'min-h-[17px] min-w-[17px] items-center justify-center rounded-full bg-primary px-1',
        className,
      )}
      {...props}
    >
      <Text className="text-primary-foreground leading-[17px]" variant="caption">
        {count > max ? `${max}+` : count}
      </Text>
    </View>
  );
}
