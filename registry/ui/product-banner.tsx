import { Pressable, View } from 'react-native';

import { LikeButton } from '@/components/ui/like-button';
import type { ProductCardProps } from '@/components/ui/product-card';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type ProductBannerProps = ProductCardProps;

/** One product across the whole width, with its picture on the end half. */
export function ProductBanner({
  className,
  image,
  name,
  liked = false,
  likeLabel = `Like ${name}`,
  onLikedChange,
  onPress,
  price,
  ...props
}: ProductBannerProps) {
  return (
    <View className={cn('h-[210px]', className)} {...props}>
      <Pressable
        accessibilityLabel={`${name}, ${price}`}
        accessibilityRole={onPress ? 'button' : undefined}
        className={cn(
          'flex-1 flex-row overflow-hidden rounded-card bg-picture',
          onPress && 'active:opacity-80',
        )}
        onPress={onPress}
      >
        <View className="flex-1 ps-[18px] pt-[54px]">
          <Text className="text-lg text-picture-muted" numberOfLines={2}>
            {name}
          </Text>
          <Text className="mt-1 text-picture-foreground" variant="title">
            {price}
          </Text>
        </View>
        <View className="flex-1">{image}</View>
      </Pressable>

      {onLikedChange ? (
        // On top of the button above instead of inside it, or screen readers could not reach it.
        <LikeButton
          accessibilityLabel={likeLabel}
          className="absolute start-4 bottom-6"
          liked={liked}
          onLikedChange={onLikedChange}
        />
      ) : null}
    </View>
  );
}
