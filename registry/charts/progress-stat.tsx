import type { ComponentType } from 'react';
import { View, type ViewProps } from 'react-native';

import { ProgressBar } from '@/components/charts/progress-bar';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { TONE_SOLID, TONE_TEXT, type Tone, toneColor } from '@/lib/tones';
import { cn } from '@/lib/utils';

export type ProgressStatProps = Omit<ViewProps, 'children'> & {
  title: string;
  /** 0 to 100. */
  value: number;
  /** An icon component. It gets `color` and `size` props. */
  icon: ComponentType<{ color?: string; size?: number }>;
  tone?: Tone;
  /** Shown instead of the percentage, e.g. "7 / 10 km". */
  valueLabel?: string;
};

/** A card with an icon, a title and how far along something is. */
export function ProgressStat({
  className,
  icon: Icon,
  title,
  tone = 'meadow',
  value,
  valueLabel = `${Math.round(value)}%`,
  ...props
}: ProgressStatProps) {
  return (
    <Card
      accessibilityLabel={`${title}, ${valueLabel}`}
      accessible
      className={cn('flex-row items-center gap-4', className)}
      {...props}
    >
      <View
        className={cn('h-[57px] w-[59px] items-center justify-center rounded-lg', TONE_SOLID[tone])}
      >
        <Icon color="#ffffff" size={30} />
      </View>
      <View className="h-[57px] flex-1 justify-between">
        <View className="flex-row items-start justify-between gap-3">
          <Text className="shrink font-semibold text-sm" numberOfLines={1}>
            {title}
          </Text>
          <Text className={cn('font-semibold text-sm', TONE_TEXT[tone])}>{valueLabel}</Text>
        </View>
        <ProgressBar color={toneColor(tone)} value={value} />
      </View>
    </Card>
  );
}
