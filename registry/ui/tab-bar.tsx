import { type ComponentType, useEffect } from 'react';
import { Platform, Pressable, View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type TabBarItem = {
  value: string;
  /** Required: only the icon is shown, so this is what screen readers say. */
  label: string;
  /** An icon component. It gets `color` and `size` props. */
  icon: ComponentType<{ color?: string; size?: number }>;
};

export type TabBarProps = Omit<ViewProps, 'children'> & {
  /** Three to five tabs. */
  items: TabBarItem[];
  /** The `value` of the current tab. */
  value: string;
  onValueChange: (value: string) => void;
  /** `circle` puts the current tab's icon in a filled circle. */
  variant?: 'plain' | 'circle';
};

/**
 * The bar at the bottom of the screen. It does not know your router: pass the current route as
 * `value`, and navigate in `onValueChange`.
 */
export function TabBar({
  className,
  items,
  onValueChange,
  style,
  value,
  variant = 'plain',
  ...props
}: TabBarProps) {
  const insets = useSafeAreaInsets();
  const circle = variant === 'circle';

  // The bar's colour continues behind the phone's own buttons. The iPhone's line is only at the
  // bottom of its area, so the circle can overlap the empty part above it.
  const paddingBottom = circle
    ? Math.max(insets.bottom - (Platform.OS === 'ios' ? 11 : 0), 13)
    : insets.bottom;

  return (
    <View
      accessibilityRole="tablist"
      className={cn(
        'flex-row rounded-t-card bg-card shadow-card',
        circle ? 'pt-[13px]' : 'pt-2',
        items.length > 3 ? 'px-2.5' : 'px-9',
        className,
      )}
      style={[{ paddingBottom }, style]}
      {...props}
    >
      {items.map((item) => (
        <Tab
          circle={circle}
          item={item}
          key={item.value}
          onPress={() => onValueChange(item.value)}
          selected={item.value === value}
        />
      ))}
    </View>
  );
}

type TabProps = { circle: boolean; item: TabBarItem; onPress: () => void; selected: boolean };

function Tab({ circle, item, onPress, selected }: TabProps) {
  const selectedColor: ThemeColor = circle ? '--color-primary-foreground' : '--color-primary';
  const [color] = useThemeColors([selected ? selectedColor : '--color-muted-foreground']);
  const Icon = item.icon;

  return (
    <Pressable
      accessibilityLabel={item.label}
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      className={cn(
        'flex-1 items-center justify-center active:opacity-60',
        circle ? 'h-[60px]' : 'h-[54px]',
      )}
      onPress={onPress}
    >
      {circle ? <Circle visible={selected} /> : null}
      {/* On web, the circle would cover an icon that is not in a view of its own. */}
      <View>
        <Icon color={color} size={24} />
      </View>
    </Pressable>
  );
}

function Circle({ visible }: { visible: boolean }) {
  const visibility = useSharedValue(visible ? 1 : 0);

  useEffect(() => {
    visibility.set(withTiming(visible ? 1 : 0, { duration: 180 }));
  }, [visible, visibility]);

  const style = useAnimatedStyle(() => ({
    opacity: visibility.get(),
    transform: [{ scale: 0.6 + visibility.get() * 0.4 }],
  }));

  return (
    <Animated.View style={[{ position: 'absolute' }, style]}>
      <View className="h-[60px] w-[60px] rounded-full bg-primary" />
    </Animated.View>
  );
}
