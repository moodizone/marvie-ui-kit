import type { ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { LikeButton } from '@/components/ui/like-button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type ProductCardProps = Omit<ViewProps, 'children'> & {
  name: string;
  /** Already formatted, e.g. "$120". */
  price: string;
  /** Fills the frame. Pictures without a background look best. */
  image: ReactNode;
  liked?: boolean;
  /** Shows the heart. */
  onLikedChange?: (liked: boolean) => void;
  /** What screen readers call the heart. */
  likeLabel?: string;
  onPress?: () => void;
};

/** A product for a grid with two columns. Give it `className="flex-1"` there. */
export function ProductCard({
  className,
  image,
  name,
  liked = false,
  likeLabel = `Like ${name}`,
  onLikedChange,
  onPress,
  price,
  ...props
}: ProductCardProps) {
  return (
    <View className={className} {...props}>
      <Pressable
        accessibilityLabel={`${name}, ${price}`}
        accessibilityRole={onPress ? 'button' : undefined}
        className={cn(onPress && 'active:opacity-80')}
        onPress={onPress}
      >
        <View className="aspect-[5/7] overflow-hidden rounded-card bg-picture">{image}</View>
        <Text className="mt-3 text-muted-foreground" numberOfLines={1} variant="small">
          {name}
        </Text>
        <Text className="mt-1 font-bold" variant="small">
          {price}
        </Text>
      </Pressable>

      {onLikedChange ? (
        // On top of the button above instead of inside it, or screen readers could not reach it.
        <View
          className="absolute start-0 end-0 top-0 aspect-[5/7] items-start justify-end ps-4 pb-6"
          pointerEvents="box-none"
        >
          <LikeButton accessibilityLabel={likeLabel} liked={liked} onLikedChange={onLikedChange} />
        </View>
      ) : null}
    </View>
  );
}
