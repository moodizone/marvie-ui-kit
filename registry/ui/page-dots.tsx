import { View, type ViewProps } from 'react-native';
import Animated, {
  interpolate,
  type SharedValue,
  useAnimatedStyle,
  useDerivedValue,
} from 'react-native-reanimated';

import { cn } from '@/lib/utils';

export type PageDotsProps = ViewProps & {
  count: number;
  /** The current page, from 0. */
  index: number;
  /** Pass a Carousel's `progress` to make the dots follow the finger. */
  progress?: SharedValue<number>;
};

export function PageDots({ className, count, index, progress, ...props }: PageDotsProps) {
  return (
    <View
      accessibilityLabel={`${index + 1} / ${count}`}
      accessibilityRole="image"
      accessible
      className={cn('flex-row items-center justify-center gap-4', className)}
      {...props}
    >
      {Array.from({ length: count }, (_, i) => (
        <Dot key={i} index={i} current={index} progress={progress} />
      ))}
    </View>
  );
}

type DotProps = { index: number; current: number; progress?: SharedValue<number> };

function Dot({ current, index, progress }: DotProps) {
  const distance = useDerivedValue(() => Math.abs((progress ? progress.get() : current) - index));
  // The active colour fades in on top, so both colours can come from the theme.
  const activeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(distance.get(), [0, 1], [1, 0], 'clamp'),
  }));

  return (
    <View className="h-[9px] w-[9px] overflow-hidden rounded-full bg-border">
      <Animated.View style={[{ flex: 1 }, activeStyle]}>
        <View className="flex-1 bg-primary" />
      </Animated.View>
    </View>
  );
}
