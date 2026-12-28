import type { ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { LikeButton } from '@/components/ui/like-button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type MediaCardProps = Omit<ViewProps, 'children'> & {
  /** Fills the frame, e.g. `<Image className="h-full w-full" source={...} />`. */
  image: ReactNode;
  title: string;
  description?: string;
  /** Already formatted, e.g. "42 likes". */
  likes?: string;
  liked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  onPress?: () => void;
};

/** A large picture with a title and likes below it. */
export function MediaCard({
  className,
  description,
  image,
  liked = false,
  likes,
  onLikedChange,
  onPress,
  title,
  ...props
}: MediaCardProps) {
  return (
    <View className={cn('rounded-card bg-card shadow-card', className)} {...props}>
      <Pressable
        accessibilityLabel={[title, description].filter(Boolean).join(', ')}
        accessibilityRole={onPress ? 'button' : undefined}
        className={cn('p-6', onPress && 'active:opacity-80')}
        onPress={onPress}
      >
        <View className="aspect-[271/156] overflow-hidden rounded-lg bg-muted">{image}</View>
        <Text
          className={cn('mt-[18px] font-bold', likes && 'pe-28')}
          numberOfLines={1}
          variant="small"
        >
          {title}
        </Text>
        {description ? (
          <Text className="mt-1.5 text-muted-foreground" variant="caption">
            {description}
          </Text>
        ) : null}
      </Pressable>

      {likes ? (
        // On top of the button above instead of inside it, or screen readers could not reach it.
        <View className="absolute start-6 end-6 top-6" pointerEvents="box-none">
          <View className="aspect-[271/156]" pointerEvents="none" />
          <LikeButton
            className="mt-[18px] self-end"
            label={likes}
            liked={liked}
            onLikedChange={onLikedChange}
          />
        </View>
      ) : null}
    </View>
  );
}
