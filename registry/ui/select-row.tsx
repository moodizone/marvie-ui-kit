import type { ReactNode } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { ChevronDownIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type SelectRowProps = Omit<PressableProps, 'children'> & {
  label: string;
  /** Shown at the end, e.g. a price or the chosen option. */
  value?: string;
  /** Before the label, as decoration. A `ProgressTile` fits exactly. */
  startSlot?: ReactNode;
  /** Turns the arrow around. Show your options below the row, or in a `Sheet`. */
  expanded?: boolean;
};

export function SelectRow({
  className,
  expanded = false,
  label,
  startSlot,
  value,
  ...props
}: SelectRowProps) {
  return (
    <Pressable
      accessibilityLabel={value ? `${label}, ${value}` : label}
      accessibilityRole="button"
      accessibilityState={{ expanded }}
      className={cn(
        'min-h-[67px] flex-row items-center rounded-lg bg-muted active:opacity-80 disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {/* The row's own label says it all, so screen readers skip the tile. */}
      <View aria-hidden>{startSlot}</View>
      <Text className="flex-1 ps-4" numberOfLines={1}>
        {label}
      </Text>
      {value ? (
        <Text className="ps-3" variant="label">
          {value}
        </Text>
      ) : null}
      <View className={cn('ps-2.5 pe-5', expanded && 'rotate-180 ps-5 pe-2.5')}>
        <ChevronDownIcon />
      </View>
    </Pressable>
  );
}
