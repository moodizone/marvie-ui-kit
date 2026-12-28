import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';

import { Text } from '@/components/ui/text';
import { useStrokeProgress } from '@/lib/stroke-progress';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const WIDTH = 70;
const HEIGHT = 67;
const STROKE = 3;
const RADIUS = 12;

/** A rounded rectangle that starts at the top middle and runs clockwise. */
const X = STROKE / 2;
const RIGHT = WIDTH - X;
const BOTTOM = HEIGHT - X;
const corner = (x: number, y: number) => `A${RADIUS} ${RADIUS} 0 0 1 ${x} ${y}`;
const OUTLINE = [
  `M${WIDTH / 2} ${X}`,
  `H${RIGHT - RADIUS}`,
  corner(RIGHT, X + RADIUS),
  `V${BOTTOM - RADIUS}`,
  corner(RIGHT - RADIUS, BOTTOM),
  `H${X + RADIUS}`,
  corner(X, BOTTOM - RADIUS),
  `V${X + RADIUS}`,
  corner(X + RADIUS, X),
  'Z',
].join('');
const OUTLINE_LENGTH =
  2 * (RIGHT - X - 2 * RADIUS) + 2 * (BOTTOM - X - 2 * RADIUS) + 2 * Math.PI * RADIUS;

export type ProgressTileProps = Omit<ViewProps, 'children'> & {
  /** 0 to 100. */
  value: number;
  /** Shown under the tile. */
  label?: string;
  color?: ThemeColor;
  /** Shown in the tile: an emoji or an icon. */
  children?: ReactNode;
};

export function ProgressTile({
  children,
  className,
  color = '--color-meadow-300',
  label,
  value,
  ...props
}: ProgressTileProps) {
  const [stroke] = useThemeColors([color]);
  const animatedProps = useStrokeProgress(value, STROKE, OUTLINE_LENGTH);

  return (
    <View
      accessibilityLabel={label}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(Math.min(Math.max(value, 0), 100)) }}
      accessible
      className={cn('items-center gap-2', className)}
      {...props}
    >
      <View className="items-center justify-center" style={{ width: WIDTH, height: HEIGHT }}>
        <View className="absolute inset-px rounded-lg bg-muted" />
        <Svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
          <AnimatedPath
            animatedProps={animatedProps}
            d={OUTLINE}
            fill="none"
            stroke={stroke}
            strokeDasharray={[OUTLINE_LENGTH, OUTLINE_LENGTH]}
            strokeLinecap="round"
            strokeWidth={STROKE}
          />
        </Svg>
        {typeof children === 'string' ? <Text className="text-[26px]">{children}</Text> : children}
      </View>
      {label ? <Text className="text-center font-bold text-xs">{label}</Text> : null}
    </View>
  );
}
