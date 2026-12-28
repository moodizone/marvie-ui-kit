import { type ComponentType, type ReactNode, useEffect, useState } from 'react';
import { I18nManager, Pressable, ScrollView, View, type ViewProps } from 'react-native';
import Animated, {
  Easing,
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { Text } from '@/components/ui/text';
import { useAndroidBack } from '@/lib/use-android-back';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

/**
 * Where the top corner of each card ends up, as a part of the width and height of the menu, and how
 * far the card is turned. The last one is your screen.
 */
const CARDS = {
  back: { x: 0.497, y: 0.233, degrees: 21 },
  middle: { x: 0.628, y: 0.151, degrees: 12 },
  screen: { x: 0.771, y: 0.091, degrees: 7 },
};
const SCALE = 0.95;
const RADIUS = 44;

export type SideMenuItem = {
  label: string;
  /** An icon component. It gets `color` and `size` props. */
  icon?: ComponentType<{ color?: string; size?: number }>;
  onPress: () => void;
};

export type SideMenuProps = Omit<ViewProps, 'children'> & {
  items: SideMenuItem[];
  open: boolean;
  /** Called with `false` when the user taps the screen, chooses an item or presses Back. */
  onOpenChange: (open: boolean) => void;
  /** Above the items, e.g. a picture and a name. */
  header?: ReactNode;
  /** Below the items, e.g. a button. */
  footer?: ReactNode;
  /** What screen readers call the menu, and the part of the screen that closes it. */
  accessibilityLabel?: string;
  closeLabel?: string;
  /** Defaults to the direction of the whole app. */
  rtl?: boolean;
  /** The screen that moves aside. It needs its own background. */
  children: ReactNode;
};

/** A menu behind the screen. Opening it turns the screen aside, on top of two coloured cards. */
export function SideMenu({
  accessibilityLabel = 'Menu',
  children,
  className,
  closeLabel = 'Close menu',
  footer,
  header,
  items,
  onOpenChange,
  open,
  rtl = I18nManager.isRTL,
  ...props
}: SideMenuProps) {
  const insets = useSafeAreaInsets();
  const progress = useSharedValue(open ? 1 : 0);
  // Stays true while the closing animation runs.
  const [mounted, setMounted] = useState(open);

  if (open && !mounted) setMounted(true);

  useEffect(() => {
    progress.set(
      withTiming(
        open ? 1 : 0,
        { duration: 350, easing: Easing.inOut(Easing.cubic) },
        (finished) => {
          if (finished && !open) scheduleOnRN(setMounted, false);
        },
      ),
    );
  }, [open, progress]);

  useAndroidBack(open, () => onOpenChange(false));

  return (
    <View
      className={cn(
        'flex-1 overflow-hidden bg-background bg-linear-to-br from-background to-background-end',
        className,
      )}
      {...props}
    >
      {mounted ? (
        <>
          <ScrollView
            accessibilityLabel={accessibilityLabel}
            accessibilityRole="menu"
            aria-hidden={!open}
            className="absolute start-0 top-0 bottom-0 w-[53%]"
            contentContainerStyle={{
              paddingTop: insets.top + 38,
              paddingBottom: insets.bottom + 24,
            }}
            showsVerticalScrollIndicator={false}
          >
            {header}
            <View className="py-4">
              {items.map((item) => (
                <MenuItem
                  item={item}
                  key={item.label}
                  onPress={() => {
                    onOpenChange(false);
                    item.onPress();
                  }}
                />
              ))}
            </View>
            {footer}
          </ScrollView>
          <TurningCard card={CARDS.back} progress={progress} rtl={rtl}>
            <View className="flex-1 bg-coral-300" />
          </TurningCard>
          <TurningCard card={CARDS.middle} progress={progress} rtl={rtl}>
            <View className="flex-1 bg-meadow-300" />
          </TurningCard>
        </>
      ) : null}

      <TurningCard card={CARDS.screen} progress={progress} rtl={rtl} touchable>
        <View aria-hidden={open} style={{ flex: 1 }}>
          {children}
        </View>
        {open ? (
          <Pressable
            accessibilityLabel={closeLabel}
            accessibilityRole="button"
            className="absolute inset-0"
            onPress={() => onOpenChange(false)}
          />
        ) : null}
      </TurningCard>
    </View>
  );
}

function MenuItem({ item, onPress }: { item: SideMenuItem; onPress: () => void }) {
  const [color] = useThemeColors(['--color-muted-foreground']);
  const Icon = item.icon;

  return (
    <Pressable
      accessibilityLabel={item.label}
      accessibilityRole="menuitem"
      className="min-h-[54px] flex-row items-center gap-3 ps-7 active:opacity-60"
      onPress={onPress}
    >
      {Icon ? <Icon color={color} size={24} /> : null}
      <Text className="flex-1 text-muted-foreground">{item.label}</Text>
    </Pressable>
  );
}

type TurningCardProps = {
  card: { x: number; y: number; degrees: number };
  children: ReactNode;
  progress: SharedValue<number>;
  rtl: boolean;
  touchable?: boolean;
};

/** Fills the menu while closed. Turns around its top corner, so that corner is easy to place. */
function TurningCard({ card, children, progress, rtl, touchable }: TurningCardProps) {
  // Transforms do not follow the layout direction, so right-to-left needs its own signs.
  const direction = rtl ? -1 : 1;

  const style = useAnimatedStyle(() => {
    const value = progress.get();
    return {
      borderRadius: value * RADIUS,
      transform: [
        { translateX: `${value * card.x * 100 * direction}%` },
        { translateY: `${value * card.y * 100}%` },
        { rotate: `${-value * card.degrees * direction}deg` },
        { scale: 1 - value * (1 - SCALE) },
      ],
    };
  });

  return (
    <Animated.View
      pointerEvents={touchable ? 'auto' : 'none'}
      style={[
        {
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          transformOrigin: rtl ? 'top right' : 'top left',
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}
