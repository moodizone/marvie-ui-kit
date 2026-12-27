import type { ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type BookedCardProps = Omit<ViewProps, 'children'> & {
  title: string;
  description?: string;
  /** A short line with a green dot above the title. */
  status?: string;
  /** Fills the small square: a picture or an emoji. */
  image?: ReactNode;
  actionLabel?: string;
  onActionPress?: () => void;
  /** Shows a button with two dots at the end. */
  onMorePress?: () => void;
  moreLabel?: string;
};

export function BookedCard({
  actionLabel,
  className,
  description,
  image,
  moreLabel = 'More',
  onActionPress,
  onMorePress,
  status,
  title,
  ...props
}: BookedCardProps) {
  return (
    <View
      className={cn(
        'min-h-[141px] flex-row items-center rounded-card bg-card py-4 ps-6 shadow-card',
        className,
      )}
      {...props}
    >
      <View className="h-[77px] w-20 items-center justify-center overflow-hidden rounded-lg bg-picture">
        {typeof image === 'string' ? <Text className="text-4xl">{image}</Text> : image}
      </View>
      <View className="flex-1 ps-[18px]">
        {status ? (
          <View className="mb-1.5 flex-row items-center gap-2">
            <View className="h-4 w-4 items-center justify-center rounded-full border border-primary/35">
              <View className="h-[7px] w-[7px] rounded-full bg-primary" />
            </View>
            <Text className="shrink text-muted-foreground" numberOfLines={1} variant="caption">
              {status}
            </Text>
          </View>
        ) : null}
        <Text className="font-bold" numberOfLines={1} variant="small">
          {title}
        </Text>
        {description ? (
          <Text
            className="mt-1.5 text-muted-foreground leading-4"
            numberOfLines={actionLabel ? 1 : 3}
            variant="caption"
          >
            {description}
          </Text>
        ) : null}
        {actionLabel ? (
          <Button
            className="mt-2.5 min-h-7 self-start rounded-[8px] px-6"
            hitSlop={10}
            onPress={onActionPress}
            size="sm"
            textClassName="text-xs"
          >
            {actionLabel}
          </Button>
        ) : null}
      </View>
      {onMorePress ? (
        <Pressable
          accessibilityLabel={moreLabel}
          accessibilityRole="button"
          className="h-12 w-[35px] items-center justify-center gap-[5px] active:opacity-60"
          hitSlop={{ top: 20, bottom: 20, left: 4 }}
          onPress={onMorePress}
        >
          <View className="h-[3px] w-[3px] rounded-full bg-muted-foreground" />
          <View className="h-[3px] w-[3px] rounded-full bg-muted-foreground" />
        </Pressable>
      ) : (
        <View className="w-6" />
      )}
    </View>
  );
}
