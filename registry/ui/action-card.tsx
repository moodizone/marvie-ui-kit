import type { ComponentType } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { PlayIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { TONE_ON, TONE_SOLID, type Tone, toneColor, toneOnColor } from '@/lib/tones';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

type IconComponent = ComponentType<{ color?: string; size?: number }>;

export type ActionCardProps = Omit<PressableProps, 'children'> & {
  title: string;
  description?: string;
  /** Above the title, such as a category. */
  label?: string;
  /** Next to the label. An icon component. It gets `color` and `size` props. */
  icon?: IconComponent;
  /** Next to the round icon at the bottom. */
  actionLabel: string;
  /** In the round button. */
  actionIcon?: IconComponent;
  tone?: Tone;
};

/** A small coloured card with one thing to do. The whole card is the button. */
export function ActionCard({
  actionIcon: ActionIcon = PlayIcon,
  actionLabel,
  className,
  description,
  icon: Icon,
  label,
  title,
  tone = 'meadow',
  ...props
}: ActionCardProps) {
  // Icons from other libraries do not know the theme's names, so they get the colour itself.
  const [color, onColor] = useThemeColors([toneColor(tone), toneOnColor(tone)]);

  return (
    <Pressable
      accessibilityLabel={[actionLabel, title, description, label].filter(Boolean).join(', ')}
      accessibilityRole="button"
      className={cn(
        'min-h-[210px] justify-between gap-3 rounded-card px-6 pt-[26px] pb-8 shadow-card active:opacity-90 disabled:opacity-50',
        TONE_SOLID[tone],
        className,
      )}
      {...props}
    >
      <View className="min-h-[18px] flex-row items-center gap-2">
        {Icon ? <Icon color={onColor} size={16} /> : null}
        <Text className={cn('shrink', TONE_ON[tone])} numberOfLines={1} variant="small">
          {label}
        </Text>
      </View>
      <View className="gap-2">
        <Text className={cn('font-semibold', TONE_ON[tone])} numberOfLines={2}>
          {title}
        </Text>
        <Text className={TONE_ON[tone]} numberOfLines={1} variant="small">
          {description}
        </Text>
      </View>
      <View className="flex-row items-center gap-2.5">
        <View className="h-9 w-9 items-center justify-center rounded-full bg-white">
          <ActionIcon color={color} size={16} />
        </View>
        <Text className={cn('shrink font-semibold', TONE_ON[tone])} numberOfLines={1}>
          {actionLabel}
        </Text>
      </View>
    </Pressable>
  );
}
