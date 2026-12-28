import type { ComponentType, ReactNode } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { StarIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type HeroCardDetail = {
  label: string;
  /** An icon component. It gets `color` and `size` props. */
  icon?: ComponentType<{ color?: string; size?: number }>;
};

export type HeroCardProps = Omit<PressableProps, 'children'> & {
  /** Fills the card, e.g. `<Image className="h-full w-full" source={...} />`. */
  image: ReactNode;
  title?: string;
  /** `sm` is a small card for a row of them. It only shows the title. */
  size?: 'default' | 'sm';
  /** At the top, such as a place. */
  startDetail?: HeroCardDetail;
  endDetail?: HeroCardDetail;
  /** Already formatted, e.g. "$120". */
  price?: string;
  /** Filled stars, out of 5. */
  rating?: number;
  /** What screen readers say for the stars. */
  ratingLabel?: string;
};

/** A picture with text on top of it. Its bottom half gets darker, so white text stays readable. */
export function HeroCard({
  className,
  endDetail,
  image,
  onPress,
  price,
  rating,
  ratingLabel = `${rating} out of 5 stars`,
  size = 'default',
  startDetail,
  title,
  ...props
}: HeroCardProps) {
  const small = size === 'sm';

  return (
    <Pressable
      accessibilityLabel={[
        title,
        startDetail?.label,
        endDetail?.label,
        price,
        rating !== undefined && ratingLabel,
      ]
        .filter(Boolean)
        .join(', ')}
      accessibilityRole={onPress ? 'button' : 'image'}
      className={cn(
        // The shadow and the rounded picture need a view each: clipping also cuts off a shadow.
        'rounded-card bg-card shadow-card',
        small ? 'h-[200px] w-[143px]' : 'aspect-[305/540]',
        onPress && 'active:opacity-90',
        className,
      )}
      onPress={onPress}
      {...props}
    >
      <View className="flex-1 overflow-hidden rounded-card">
        <View className="absolute inset-0">{image}</View>
        <View className="absolute start-0 end-0 bottom-0 h-1/2 bg-linear-to-b from-black/0 to-black/70" />

        {small ? (
          <View className="flex-1 justify-end px-6 pb-[26px]">
            <Text className="font-semibold text-white leading-5">{title}</Text>
          </View>
        ) : (
          <View className="flex-1 justify-between px-[30px] pt-[34px] pb-12">
            <View className="flex-row justify-between gap-4">
              <Detail className="shrink" detail={startDetail} />
              <Detail detail={endDetail} />
            </View>
            <View>
              <Text className="font-semibold text-3xl text-white leading-10">{title}</Text>
              <View className="mt-6 flex-row items-center justify-between">
                <Text className="font-semibold text-white text-xl">{price}</Text>
                {rating === undefined ? null : <Stars rating={rating} />}
              </View>
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
}

function Detail({ className, detail }: { className?: string; detail?: HeroCardDetail }) {
  // An empty view keeps the other one at its own side.
  if (!detail) return <View />;
  const Icon = detail.icon;

  return (
    <View className={cn('flex-row items-center gap-1.5', className)}>
      {Icon ? <Icon color="#ffffff" size={19} /> : null}
      <Text className="shrink text-white text-xl" numberOfLines={1}>
        {detail.label}
      </Text>
    </View>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <View className="flex-row gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <View className={star <= Math.round(rating) ? undefined : 'opacity-50'} key={star}>
          <StarIcon color="#ffffff" size={19} />
        </View>
      ))}
    </View>
  );
}
