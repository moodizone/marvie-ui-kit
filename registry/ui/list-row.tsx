import type { ReactNode } from 'react';
import { Pressable, type PressableProps, View, type ViewProps } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { ChevronIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type ListRowProps = Omit<ViewProps, 'children'> &
  Pick<PressableProps, 'disabled' | 'onPress'> & {
    title: string;
    /** Smaller text under the title. Use `\n` for more than one line. */
    description?: string;
    /** Before the title, as decoration: a small `IconTile` or an `Avatar`. */
    startSlot?: ReactNode;
    /** At the end, e.g. a `Switch`. Controls only work in a row without `onPress`. */
    endSlot?: ReactNode;
    /** A count at the end of the row. */
    badge?: number;
    /** A line under the row, starting at the edge of the row or below the title. */
    separator?: 'edge' | 'title';
  };

/**
 * One line of a settings screen or menu. With `onPress` it is a button with an arrow.
 *
 * Put a group of rows in a `<View className="bg-card">`. Row heights do not always fit the phone's
 * pixels, and without it the background can show through as a thin line between two rows.
 */
export function ListRow({
  badge,
  className,
  description,
  disabled,
  endSlot,
  onPress,
  separator,
  startSlot,
  title,
  ...props
}: ListRowProps) {
  const rowClassName = cn('min-h-[70px] flex-row bg-card ps-4', className);

  const content = (
    <>
      {/* The title says it all, so screen readers skip the picture. */}
      {startSlot ? (
        <View aria-hidden className="justify-center py-[15px] pe-4">
          {startSlot}
        </View>
      ) : null}
      <View className="flex-1 flex-row items-center gap-4 py-3 pe-4">
        <View className="flex-1 gap-0.5">
          <Text
            className={description ? undefined : 'text-lg'}
            variant={description ? 'label' : 'body'}
          >
            {title}
          </Text>
          {description ? (
            <Text className="leading-5" variant="small">
              {description}
            </Text>
          ) : null}
        </View>
        {badge ? <Badge count={badge} /> : null}
        {endSlot}
        {onPress ? (
          // The arrow is narrower than its icon, so this lines it up with the edge of a switch.
          <View className="-me-[7px]">
            <ChevronIcon color="--color-muted-foreground" />
          </View>
        ) : null}
        {separator === 'title' ? <Separator className="start-0" /> : null}
      </View>
      {separator === 'edge' ? <Separator className="start-4" /> : null}
    </>
  );

  if (!onPress) {
    return (
      <View className={rowClassName} {...props}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityLabel={[title, ...(description?.split('\n') ?? []), badge]
        .filter(Boolean)
        .join(', ')}
      accessibilityRole="button"
      className={cn(rowClassName, 'active:opacity-80 disabled:opacity-50')}
      disabled={disabled}
      onPress={onPress}
      {...props}
    >
      {content}
    </Pressable>
  );
}

function Separator({ className }: { className: string }) {
  return <View className={cn('absolute end-0 bottom-0 h-[0.5px] bg-border', className)} />;
}
