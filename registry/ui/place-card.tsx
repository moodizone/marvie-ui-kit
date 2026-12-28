import type { ComponentType, ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { ExpandIcon, StarIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { TONE_ON, TONE_SOLID, TONE_TEXT, type Tone, toneColor, toneOnColor } from '@/lib/tones';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type PlaceCardProps = Omit<ViewProps, 'children'> & {
  title: string;
  description?: string;
  /**
   * A picture of the map, or a map view. It fills the frame. White lines on a see-through
   * background let the card's colour show.
   */
  image: ReactNode;
  /** In the pin, in the middle of the map. An icon component. It gets `color` and `size` props. */
  icon?: ComponentType<{ color?: string; size?: number }>;
  /** Already formatted, e.g. "4.9". */
  rating?: string;
  /** What screen readers say for the rating. */
  ratingLabel?: string;
  /** Already formatted, e.g. "25 - 30 min". */
  duration?: string;
  distance?: string;
  /** Shows a button on the map. */
  onExpandPress?: () => void;
  expandLabel?: string;
  tone?: Tone;
};

/** A place on a small map. */
export function PlaceCard({
  className,
  description,
  distance,
  duration,
  expandLabel = 'Open the map',
  icon: Icon,
  image,
  onExpandPress,
  rating,
  ratingLabel = `Rating ${rating}`,
  title,
  tone = 'meadow',
  ...props
}: PlaceCardProps) {
  // Icons from other libraries do not know the theme's names, so they get the colour itself.
  const [color, onColor] = useThemeColors([toneColor(tone), toneOnColor(tone)]);

  return (
    <View
      className={cn('rounded-card px-6 py-8 shadow-card', TONE_SOLID[tone], className)}
      {...props}
    >
      <View className="aspect-[271/156]">
        <View aria-hidden className="absolute inset-0 overflow-hidden rounded-lg">
          {image}
        </View>
        <View
          className="absolute inset-0 rounded-lg border border-white border-dashed"
          pointerEvents="none"
        />
        {Icon ? (
          <View
            aria-hidden
            className="absolute inset-0 items-center justify-center"
            pointerEvents="none"
          >
            {/* A turned square behind the pin makes its tip. */}
            <View className="absolute mt-11 h-2.5 w-2.5 rotate-45 rounded-[2px] bg-white" />
            <View className="h-[47px] w-[50px] items-center justify-center rounded-[8px] bg-white">
              <Icon color={color} size={24} />
            </View>
          </View>
        ) : null}
        {onExpandPress ? (
          <Pressable
            accessibilityLabel={expandLabel}
            accessibilityRole="button"
            className="absolute end-4 bottom-4 h-7 w-7 items-center justify-center rounded-[7px] bg-white active:opacity-80"
            hitSlop={12}
            onPress={onExpandPress}
          >
            <ExpandIcon color={toneColor(tone)} size={20} />
          </Pressable>
        ) : null}
      </View>

      <Text className={cn('mt-[26px]', TONE_ON[tone])} variant="label">
        {title}
      </Text>
      <View className="mt-2 flex-row items-center gap-2">
        {rating ? (
          <View accessibilityLabel={ratingLabel} accessible className="flex-row items-center gap-1">
            <View className="-ms-0.5">
              <StarIcon color={onColor} size={22} />
            </View>
            <Text className={TONE_ON[tone]}>{rating}</Text>
          </View>
        ) : null}
        {rating && description ? (
          <View className="h-[3px] w-[3px] rounded-full" style={{ backgroundColor: onColor }} />
        ) : null}
        <Text className={cn('shrink', TONE_ON[tone])} numberOfLines={1}>
          {description}
        </Text>
      </View>
      {duration || distance ? (
        <View className="mt-3 flex-row items-center gap-[11px]">
          {duration ? (
            <View className="min-h-[27px] min-w-[111px] items-center justify-center rounded-[8px] bg-white px-3">
              <Text className={cn('font-bold', TONE_TEXT[tone])} variant="caption">
                {duration}
              </Text>
            </View>
          ) : null}
          <Text className={cn('font-bold', TONE_ON[tone])} variant="caption">
            {distance}
          </Text>
        </View>
      ) : null}
    </View>
  );
}
