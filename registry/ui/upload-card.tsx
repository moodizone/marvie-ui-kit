import { Pressable, type PressableProps, View } from 'react-native';

import { Halo } from '@/components/ui/halo';
import { UploadIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { TONE_ON, TONE_SOLID, type Tone, toneColor } from '@/lib/tones';
import { cn } from '@/lib/utils';

export type UploadCardProps = Omit<PressableProps, 'children' | 'className'> & {
  title: string;
  description?: string;
  tone?: Tone;
  /** What screen readers call the button. The title by default. */
  accessibilityLabel?: string;
  className?: string;
};

/** Asks for a file. Open your file or photo picker in `onPress`. */
export function UploadCard({
  accessibilityLabel,
  className,
  description,
  title,
  tone = 'coral',
  ...props
}: UploadCardProps) {
  return (
    <View
      className={cn('rounded-card px-6 pt-[26px] pb-8 shadow-card', TONE_SOLID[tone], className)}
    >
      <Text className={TONE_ON[tone]} variant="label">
        {title}
      </Text>
      {description ? (
        <Text className={cn('mt-2 leading-6', TONE_ON[tone])}>{description}</Text>
      ) : null}
      <Pressable
        accessibilityLabel={accessibilityLabel ?? title}
        accessibilityRole="button"
        className="mt-7 min-h-[156px] items-center justify-center rounded-lg border border-white border-dashed active:opacity-70 disabled:opacity-50"
        {...props}
      >
        <Halo size="lg">
          <UploadIcon color={toneColor(tone)} />
        </Halo>
      </Pressable>
    </View>
  );
}
