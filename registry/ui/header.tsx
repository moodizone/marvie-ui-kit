import type { ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { ChevronIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type HeaderProps = Omit<ViewProps, 'children'> & {
  /** Shows the back button. */
  onBack?: () => void;
  backLabel?: string;
  title?: string;
  /** Buttons at the end. An `IconButton` with `size="xs"` fits. */
  actions?: ReactNode;
  /** `white` is for a coloured background. */
  tone?: 'default' | 'white';
};

/** The top of a screen. Put it inside a `SafeAreaView`, below the clock and battery. */
export function Header({
  actions,
  backLabel = 'Back',
  className,
  onBack,
  title,
  tone = 'default',
  ...props
}: HeaderProps) {
  const white = tone === 'white';

  return (
    <View className={cn('min-h-16 flex-row items-center gap-2 px-8', className)} {...props}>
      {/* Both sides are equally wide, which keeps the title in the middle. */}
      <View className="flex-1 items-start">
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            className="min-h-12 flex-row items-center gap-1 active:opacity-60"
            hitSlop={8}
            onPress={onBack}
          >
            {/* The arrow is narrower than its icon, so this lines it up with the screen's margin. */}
            <View className="-ms-2">
              <ChevronIcon color={white ? '#ffffff' : '--color-muted-foreground'} to="start" />
            </View>
            <Text
              className={white ? 'text-white' : 'text-muted-foreground'}
              numberOfLines={1}
              variant="label"
            >
              {backLabel}
            </Text>
          </Pressable>
        ) : null}
      </View>
      {title ? (
        <View className="max-w-[40%]">
          <Text
            accessibilityRole="header"
            className={white ? 'text-white' : undefined}
            numberOfLines={1}
            variant="label"
          >
            {title}
          </Text>
        </View>
      ) : null}
      <View className="flex-1 flex-row items-center justify-end gap-5">{actions}</View>
    </View>
  );
}
