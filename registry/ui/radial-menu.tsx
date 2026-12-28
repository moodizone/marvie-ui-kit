import { type ComponentType, useEffect, useState } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { scheduleOnRN } from 'react-native-worklets';

import { PlusIcon } from '@/components/ui/icons';
import { useAndroidBack } from '@/lib/use-android-back';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

/** The menu is an arc with round ends: a thick line around the button in the middle. */
const RADIUS = 108;
const THICKNESS = 100;
const BUTTON = 60;
/** Degrees between two buttons, and from the top to the last one. */
const MAX_STEP = 57.5;
const MAX_ANGLE = 115;

const CENTER = RADIUS + THICKNESS / 2;
const WIDTH = CENTER * 2;
const HEIGHT = Math.ceil(pointAt(MAX_ANGLE).y + THICKNESS / 2);

const SHADOW = 14;
const SHADOW_LAYERS = [2, 4, 6, 8, 10, 12, 14];

const TONES = {
  coral: 'bg-coral-300',
  carrot: 'bg-carrot-300',
  sunglow: 'bg-sunglow-300',
  meadow: 'bg-meadow-300',
  cobalt: 'bg-cobalt-300',
  royal: 'bg-royal-300',
};

/** 0 degrees is the top, and positive angles go clockwise. */
function pointAt(degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return { x: CENTER + RADIUS * Math.sin(angle), y: CENTER - RADIUS * Math.cos(angle) };
}

export type RadialMenuItem = {
  /** Required: only the icon is shown, so this is what screen readers say. */
  label: string;
  /** An icon component. It gets `color` and `size` props. */
  icon: ComponentType<{ color?: string; size?: number }>;
  tone?: keyof typeof TONES;
  onPress: () => void;
};

export type RadialMenuProps = Omit<ViewProps, 'children'> & {
  /** Two to seven buttons. */
  items: RadialMenuItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  openLabel?: string;
  closeLabel?: string;
};

/**
 * A round button that opens a fan of other buttons around itself.
 *
 * It always takes up the space of the open menu, because Android ignores touches outside a view.
 * Place it over your content with `absolute`: while closed, everything but the button lets touches
 * through.
 */
export function RadialMenu({
  className,
  closeLabel = 'Close menu',
  items,
  onOpenChange,
  open,
  openLabel = 'Open menu',
  style,
  ...props
}: RadialMenuProps) {
  const visibility = useSharedValue(open ? 1 : 0);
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

  useAndroidBack(open, () => onOpenChange(false));

  const fanStyle = useAnimatedStyle(() => ({
    opacity: visibility.get(),
    transform: [{ scale: 0.3 + visibility.get() * 0.7 }],
  }));
  // A plus that is turned halfway is a cross.
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${visibility.get() * 45}deg` }],
  }));

  const step = items.length > 1 ? Math.min(MAX_STEP, (MAX_ANGLE * 2) / (items.length - 1)) : 0;
  const lastAngle = (step * (items.length - 1)) / 2;

  return (
    <View
      className={cn('self-center', className)}
      pointerEvents="box-none"
      style={[{ width: WIDTH, height: HEIGHT }, style]}
      {...props}
    >
      {mounted ? (
        <Animated.View
          accessibilityRole="menu"
          pointerEvents={open ? 'box-none' : 'none'}
          style={[
            { position: 'absolute', inset: 0, transformOrigin: [CENTER, CENTER, 0] },
            fanStyle,
          ]}
        >
          <Arc lastAngle={lastAngle} />
          {items.map((item, i) => (
            <RadialButton
              angle={i * step - lastAngle}
              item={item}
              key={item.label}
              onPress={() => {
                onOpenChange(false);
                item.onPress();
              }}
            />
          ))}
        </Animated.View>
      ) : null}

      <Pressable
        accessibilityLabel={open ? closeLabel : openLabel}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        className="absolute h-[60px] w-[60px] items-center justify-center rounded-full bg-card shadow-card active:opacity-80"
        onPress={() => onOpenChange(!open)}
        style={{ start: CENTER - BUTTON / 2, top: CENTER - BUTTON / 2 }}
      >
        <Animated.View style={iconStyle}>
          <PlusIcon color="--color-muted-foreground" size={26} />
        </Animated.View>
      </Pressable>
    </View>
  );
}

function Arc({ lastAngle }: { lastAngle: number }) {
  const [card, shadow] = useThemeColors(['--color-card', '--color-card-shadow']);
  const start = pointAt(-lastAngle);
  const end = pointAt(lastAngle);
  const path = `M${start.x} ${start.y}A${RADIUS} ${RADIUS} 0 ${lastAngle > 90 ? 1 : 0} 1 ${end.x} ${end.y}`;

  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: -SHADOW }}>
      <Svg
        fill="none"
        height={HEIGHT + SHADOW * 2}
        strokeLinecap="round"
        viewBox={`${-SHADOW} ${-SHADOW} ${WIDTH + SHADOW * 2} ${HEIGHT + SHADOW * 2}`}
        width={WIDTH + SHADOW * 2}
      >
        {/* A box shadow can only follow a rounded rectangle, so this one is drawn in layers. */}
        {SHADOW_LAYERS.map((spread) => (
          <Path
            d={path}
            key={spread}
            stroke={shadow}
            strokeOpacity={1 / SHADOW_LAYERS.length}
            strokeWidth={THICKNESS + spread * 2}
          />
        ))}
        <Path d={path} stroke={card} strokeWidth={THICKNESS} />
      </Svg>
    </View>
  );
}

type RadialButtonProps = { angle: number; item: RadialMenuItem; onPress: () => void };

function RadialButton({ angle, item, onPress }: RadialButtonProps) {
  const { x, y } = pointAt(angle);
  const Icon = item.icon;

  return (
    <Pressable
      accessibilityLabel={item.label}
      accessibilityRole="menuitem"
      className={cn(
        'absolute h-[60px] w-[60px] items-center justify-center rounded-full active:opacity-80',
        TONES[item.tone ?? 'meadow'],
      )}
      onPress={onPress}
      // `start`, not `left`: the first button is on the right in right-to-left apps.
      style={{ start: x - BUTTON / 2, top: y - BUTTON / 2 }}
    >
      <Icon color="#ffffff" size={22} />
    </Pressable>
  );
}
