import { Pressable, type PressableProps } from 'react-native';

import { HeartIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type LikeButtonProps = Omit<PressableProps, 'children' | 'onPress'> & {
  liked: boolean;
  /** Leave it out to only show the likes. */
  onLikedChange?: (liked: boolean) => void;
  /** Shown after the heart, already formatted, e.g. "42 likes". Without it, the heart is in a white circle. */
  label?: string;
  /** What screen readers say when there is no `label`. */
  accessibilityLabel?: string;
};

export function LikeButton({
  accessibilityLabel = 'Like',
  className,
  label,
  liked,
  onLikedChange,
  ...props
}: LikeButtonProps) {
  return (
    <Pressable
      accessibilityLabel={label ?? accessibilityLabel}
      accessibilityRole={onLikedChange ? 'button' : undefined}
      accessibilityState={onLikedChange && { selected: liked }}
      className={cn(
        'flex-row items-center disabled:opacity-50',
        onLikedChange && 'active:opacity-70',
        label ? 'gap-2' : 'h-9 w-9 justify-center rounded-full bg-white',
        className,
      )}
      hitSlop={label ? { top: 14, bottom: 14, left: 8, right: 8 } : 6}
      onPress={onLikedChange && (() => onLikedChange(!liked))}
      {...props}
    >
      <HeartIcon
        color={label && !liked ? '--color-muted-foreground' : '--color-coral-300'}
        // With a label the heart is always filled, and only its colour changes.
        filled={liked || label !== undefined}
        size={label ? 19 : 18}
      />
      {label ? (
        <Text className="text-muted-foreground" variant="small">
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
}
