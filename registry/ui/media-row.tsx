import type { ReactNode } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { PauseIcon, PlayIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { useStrokeProgress } from '@/lib/stroke-progress';
import { TONE_SOFT, TONE_SOLID, type Tone, toneColor } from '@/lib/tones';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const RING = 38;
const STROKE = 2;
const RADIUS = (RING - STROKE) / 2;
const LENGTH = 2 * Math.PI * RADIUS;

/** The dark theme colours the text too. */
const TITLE: Record<Tone, string> = {
  coral: 'dark:text-coral-300',
  carrot: 'dark:text-carrot-300',
  sunglow: 'dark:text-sunglow-300',
  meadow: 'dark:text-meadow-300',
  // These two are too dark to read on their own tint.
  cobalt: 'dark:text-white',
  royal: 'dark:text-white',
};

const PLAY: Record<Tone, string> = {
  coral: 'dark:bg-coral-300/50',
  carrot: 'dark:bg-carrot-300/50',
  sunglow: 'dark:bg-sunglow-300/50',
  meadow: 'dark:bg-meadow-300/50',
  cobalt: 'dark:bg-cobalt-300/50',
  royal: 'dark:bg-royal-300/50',
};

export type MediaRowProps = Omit<PressableProps, 'children'> & {
  title: string;
  description?: string;
  tone?: Tone;
  /** In the small square: a picture, an icon or an emoji. */
  image?: ReactNode;
  /** How much has been played, 0 to 100. */
  progress?: number;
  playing?: boolean;
};

/** Something to play, with a ring that shows how far it is. The whole row is one button. */
export function MediaRow({
  className,
  description,
  image,
  playing = false,
  progress = 0,
  title,
  tone = 'meadow',
  ...props
}: MediaRowProps) {
  const [stroke] = useThemeColors([toneColor(tone)]);
  const animatedProps = useStrokeProgress(progress, STROKE, LENGTH);
  const Icon = playing ? PauseIcon : PlayIcon;

  return (
    <Pressable
      accessibilityLabel={[title, description].filter(Boolean).join(', ')}
      accessibilityRole="button"
      accessibilityState={{ selected: playing }}
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(Math.min(Math.max(progress, 0), 100)),
      }}
      className={cn(
        'min-h-[105px] flex-row items-center gap-[18px] rounded-card px-6 py-4 active:opacity-80 disabled:opacity-50',
        TONE_SOFT[tone],
        className,
      )}
      {...props}
    >
      <View
        className={cn(
          'h-[57px] w-[59px] items-center justify-center overflow-hidden rounded-lg',
          TONE_SOLID[tone],
        )}
      >
        {typeof image === 'string' ? <Text className="text-3xl">{image}</Text> : image}
      </View>
      <View className="flex-1 gap-1.5">
        <Text className={cn('font-bold', TITLE[tone])} numberOfLines={1} variant="small">
          {title}
        </Text>
        {description ? (
          <Text
            className={cn('text-muted-foreground dark:opacity-50', TITLE[tone])}
            numberOfLines={1}
            variant="small"
          >
            {description}
          </Text>
        ) : null}
      </View>
      <View className="items-center justify-center" style={{ width: RING, height: RING }}>
        <View className={cn('absolute inset-px rounded-full bg-white', PLAY[tone])} />
        <Svg height={RING} style={{ position: 'absolute' }} width={RING}>
          <AnimatedCircle
            animatedProps={animatedProps}
            cx={RING / 2}
            cy={RING / 2}
            fill="none"
            r={RADIUS}
            stroke={stroke}
            strokeDasharray={[LENGTH, LENGTH]}
            strokeLinecap="round"
            strokeWidth={STROKE}
            transform={`rotate(-90 ${RING / 2} ${RING / 2})`}
          />
        </Svg>
        <Icon color={toneColor(tone)} size={14} />
      </View>
    </Pressable>
  );
}
