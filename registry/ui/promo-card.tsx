import type { ComponentType, ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { Halo } from '@/components/ui/halo';
import { Text } from '@/components/ui/text';
import { TONE_DEEP, TONE_ON, TONE_SOLID, TONE_TEXT, type Tone, toneOnColor } from '@/lib/tones';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type PromoCardProps = Omit<ViewProps, 'children'> & {
  title: string;
  description?: string;
  tone?: Tone;
  align?: 'start' | 'center';
  /** An icon component. It gets `color` and `size` props. */
  icon?: ComponentType<{ color?: string; size?: number }>;
  /** Fills the card, behind the text. Leave the top of it empty. */
  image?: ReactNode;
  /** Draws a few darker shapes in the background. */
  shapes?: boolean;
  /** One short word on a round button, e.g. "OK". For `align="start"`. */
  actionLabel?: string;
  onActionPress?: () => void;
  /** Makes the whole card a button. Do not combine it with `actionLabel`. */
  onPress?: () => void;
};

/** A coloured card with a message, a picture or both. */
export function PromoCard({
  actionLabel,
  align = 'start',
  className,
  description,
  icon: Icon,
  image,
  onActionPress,
  onPress,
  shapes = false,
  title,
  tone = 'meadow',
  ...props
}: PromoCardProps) {
  const cardClassName = cn('min-h-[180px] rounded-card shadow-card', TONE_SOLID[tone], className);
  const [onColor] = useThemeColors([toneOnColor(tone)]);

  const content = (
    <>
      <View className="absolute inset-0 overflow-hidden rounded-card">
        {shapes ? <Shapes align={align} tone={tone} /> : null}
        {image ? (
          <View aria-hidden className="absolute inset-0">
            {image}
          </View>
        ) : null}
      </View>

      {align === 'center' ? (
        <View className="flex-1 items-center gap-1.5 px-6 py-[33px]">
          {Icon ? <Icon color={onColor} size={22} /> : null}
          <Text className={cn('mt-1.5 text-center', TONE_ON[tone])} variant="label">
            {title}
          </Text>
          {description ? (
            <Text className={cn('text-center leading-6', TONE_ON[tone])}>{description}</Text>
          ) : null}
        </View>
      ) : (
        <View className="flex-1 flex-row items-center gap-6 p-6">
          <View className="flex-1 gap-3 self-start">
            <View className="flex-row items-center gap-5">
              {Icon ? (
                <View className="h-11 w-[45px] items-center justify-center rounded-lg bg-white/35">
                  <Icon color={onColor} size={22} />
                </View>
              ) : null}
              <Text
                className={cn(
                  'shrink leading-5',
                  TONE_ON[tone],
                  description ? 'font-bold' : 'max-w-24 font-semibold',
                )}
              >
                {title}
              </Text>
            </View>
            {description ? (
              <Text className={cn('leading-6', TONE_ON[tone])}>{description}</Text>
            ) : null}
          </View>
          {actionLabel ? (
            <Pressable
              accessibilityLabel={actionLabel}
              accessibilityRole="button"
              className="rounded-full active:opacity-70"
              onPress={onActionPress}
            >
              <Halo>
                <Text
                  className={cn('font-bold', TONE_TEXT[tone])}
                  numberOfLines={1}
                  variant="small"
                >
                  {actionLabel}
                </Text>
              </Halo>
            </Pressable>
          ) : null}
        </View>
      )}
    </>
  );

  if (!onPress) {
    return (
      <View className={cardClassName} {...props}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      accessibilityLabel={[title, description].filter(Boolean).join(', ')}
      accessibilityRole="button"
      className={cn(cardClassName, 'active:opacity-90')}
      onPress={onPress}
      {...props}
    >
      {content}
    </Pressable>
  );
}

const SQUARE = 'absolute h-[110px] w-28 rounded-card';

function Shapes({ align, tone }: { align: 'start' | 'center'; tone: Tone }) {
  const color = TONE_DEEP[tone];

  if (align === 'center') {
    return (
      <>
        <View className={cn(SQUARE, 'start-0 top-[89px]', color)} />
        <View className={cn(SQUARE, '-top-[17px] start-28', color)} />
        <View
          className={cn('absolute end-[22px] top-[87px] h-[72px] w-[74px] rounded-full', color)}
        />
      </>
    );
  }

  return (
    <>
      <View className={cn(SQUARE, '-start-[30px] top-[102px]', color)} />
      <View className={cn(SQUARE, '-top-2 -end-[95px]', color)} />
      <View className={cn(SQUARE, 'start-[194px] top-[102px]', color)} />
      <View
        className={cn('absolute start-[106px] top-[46px] h-[66px] w-[68px] rounded-full', color)}
      />
    </>
  );
}
