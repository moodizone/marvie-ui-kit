import * as SwitchPrimitive from '@rn-primitives/switch';
import { type ComponentProps, useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { cn } from '@/lib/utils';

const TRACK_WIDTH = 51;
const THUMB_SIZE = 26;
const INSET = 3;

export type SwitchProps = Omit<
  ComponentProps<typeof SwitchPrimitive.Root>,
  'accessibilityLabel' | 'asChild' | 'children'
> & {
  /** Required: what the switch turns on or off. */
  accessibilityLabel: string;
};

export function Switch({ checked, className, disabled, ...props }: SwitchProps) {
  const position = useSharedValue(checked ? 1 : 0);

  useEffect(() => {
    position.set(withTiming(checked ? 1 : 0, { duration: 180 }));
  }, [checked, position]);

  // `start`, not `translateX`: it follows the layout direction, so the thumb moves the right way
  // in right-to-left apps.
  const thumbStyle = useAnimatedStyle(() => ({
    start: INSET + position.get() * (TRACK_WIDTH - THUMB_SIZE - INSET * 2),
  }));

  return (
    <SwitchPrimitive.Root
      checked={checked}
      className={cn(
        'h-8 w-[51px] justify-center rounded-full',
        checked ? 'bg-primary' : 'bg-switch-track',
        disabled && 'opacity-50',
        className,
      )}
      disabled={disabled}
      // The switch is 32 high; this makes the touch area 48.
      hitSlop={8}
      {...props}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: THUMB_SIZE,
            height: THUMB_SIZE,
            borderRadius: THUMB_SIZE / 2,
            backgroundColor: '#ffffff',
            boxShadow: '0px 2px 4px rgba(9, 11, 15, 0.2)',
          },
          thumbStyle,
        ]}
      />
    </SwitchPrimitive.Root>
  );
}
