import { type ReactNode, useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { cn } from '@/lib/utils';

export type SheetProps = {
  open: boolean;
  /** Called with `false` when the user taps outside, or presses Back on Android. */
  onOpenChange: (open: boolean) => void;
  /** Read by screen readers when the sheet opens. */
  accessibilityLabel: string;
  /** `bottom` slides up from the edge. `center` is a small popup. */
  placement?: 'bottom' | 'center';
  /** A coloured band behind the top of a bottom sheet, for a shortcut such as "Paste from SMS". */
  header?: ReactNode;
  /** Set to false to keep the sheet open until your own code closes it. */
  dismissible?: boolean;
  /** What screen readers call the area outside the sheet. */
  closeLabel?: string;
  /** For the panel. */
  className?: string;
  children?: ReactNode;
};

export function Sheet({
  accessibilityLabel,
  children,
  className,
  closeLabel = 'Close',
  dismissible = true,
  header,
  onOpenChange,
  open,
  placement = 'bottom',
}: SheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const visibility = useSharedValue(0);
  // Stays true while the closing animation runs.
  const [mounted, setMounted] = useState(open);

  if (open && !mounted) setMounted(true);

  useEffect(() => {
    visibility.set(
      withTiming(open ? 1 : 0, { duration: 250 }, (finished) => {
        if (finished && !open) scheduleOnRN(setMounted, false);
      }),
    );
  }, [open, visibility]);

  const scrimStyle = useAnimatedStyle(() => ({ opacity: visibility.get() }));
  const panelStyle = useAnimatedStyle(() =>
    placement === 'bottom'
      ? { transform: [{ translateY: (1 - visibility.get()) * height * 0.5 }] }
      : { opacity: visibility.get(), transform: [{ scale: 0.9 + visibility.get() * 0.1 }] },
  );

  const close = () => {
    if (dismissible) onOpenChange(false);
  };

  return (
    <Modal
      navigationBarTranslucent
      onRequestClose={close}
      statusBarTranslucent
      transparent
      visible={mounted}
    >
      <Animated.View style={[{ position: 'absolute', inset: 0 }, scrimStyle]}>
        <Pressable
          accessibilityLabel={closeLabel}
          accessibilityRole="button"
          accessible={dismissible}
          className="flex-1 bg-scrim"
          onPress={close}
        />
      </Animated.View>

      <KeyboardAvoidingView
        // Android shrinks a Modal's window when the keyboard opens, so only iOS needs padding.
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        pointerEvents="box-none"
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: placement === 'bottom' ? 'flex-end' : 'center',
        }}
      >
        <Animated.View
          accessibilityLabel={accessibilityLabel}
          accessibilityViewIsModal
          role="dialog"
          style={[placement === 'bottom' ? { width: '100%', maxWidth: 480 } : null, panelStyle]}
        >
          {placement === 'bottom' ? (
            // The band's colour also fills the corners behind the panel. There is always a background,
            // because Android draws square corners if it only appears later, along with the header.
            <View className={cn('rounded-t-3xl', header ? 'bg-secondary' : 'bg-popover')}>
              {header}
              <View
                className={cn('rounded-t-3xl bg-popover px-8 pt-6', className)}
                style={{ paddingBottom: insets.bottom + 24 }}
              >
                {children}
              </View>
            </View>
          ) : (
            <View className={cn('rounded-tile bg-popover p-10', className)}>{children}</View>
          )}
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
