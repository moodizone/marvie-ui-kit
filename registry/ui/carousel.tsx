import { type ReactNode, useEffect, useState } from 'react';
import { I18nManager, View, type ViewProps } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  type SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { cn } from '@/lib/utils';

const SPRING = { damping: 30, stiffness: 240, overshootClamping: true };

export type CarouselProps<Item> = Omit<ViewProps, 'children'> & {
  data: Item[];
  renderItem: (item: Item, index: number) => ReactNode;
  /** The current page, from 0. Change it to move the carousel, for example from a Next button. */
  index: number;
  onIndexChange: (index: number) => void;
  /** What screen readers call the carousel. */
  accessibilityLabel: string;
  /** Read after the label, e.g. the slide's title. Defaults to "1 / 3". */
  getItemLabel?: (item: Item, index: number) => string;
  /** Width of one slide. By default the slides on both sides show at the edges. */
  itemWidth?: number;
  gap?: number;
  /** Size of the slides on either side, compared with the current one. */
  inactiveScale?: number;
  /** Set by the carousel: 1.5 is halfway between the second and third slide. */
  progress?: SharedValue<number>;
  /** Defaults to the direction of the whole app. */
  rtl?: boolean;
};

/**
 * A row of slides, one at a time. It renders all of them, so use a list for more than about ten.
 *
 * It moves the slides itself instead of using a horizontal ScrollView, because scroll positions in
 * right-to-left layouts differ between Android, iOS and web.
 */
export function Carousel<Item>({
  accessibilityLabel,
  className,
  data,
  gap = 20,
  getItemLabel,
  inactiveScale = 0.8,
  index,
  itemWidth: itemWidthProp,
  onIndexChange,
  progress: progressProp,
  renderItem,
  rtl = I18nManager.isRTL,
  ...props
}: CarouselProps<Item>) {
  const [width, setWidth] = useState(0);
  const ownProgress = useSharedValue(index);
  const progress = progressProp ?? ownProgress;
  const dragStart = useSharedValue(index);

  const itemWidth = itemWidthProp ?? Math.max(0, width - 70);
  // Scaled slides shrink towards their own middle, so they have to move closer to keep the gap.
  const step = itemWidth - (itemWidth * (1 - inactiveScale)) / 2 + gap;
  const lastIndex = data.length - 1;
  const forward = rtl ? 1 : -1;

  useEffect(() => {
    progress.set(withSpring(index, SPRING));
  }, [index, progress]);

  const pan = usePanGesture({
    // Lets a page that contains the carousel still scroll up and down.
    activeOffsetX: [-10, 10],
    failOffsetY: [-10, 10],
    onActivate: () => {
      'worklet';
      dragStart.set(progress.get());
    },
    onUpdate: (event) => {
      'worklet';
      const next = dragStart.get() + (event.translationX * forward) / step;
      progress.set(Math.min(Math.max(next, 0), lastIndex));
    },
    onDeactivate: (event) => {
      'worklet';
      // Where a flick would end up, but never more than one slide away.
      const from = Math.round(dragStart.get());
      const projected = Math.round(progress.get() + (event.velocityX * forward * 0.15) / step);
      const target = Math.min(Math.max(projected, from - 1, 0), from + 1, lastIndex);
      progress.set(withSpring(target, SPRING));
      if (target !== index) scheduleOnRN(onIndexChange, target);
    },
  });

  const current = data[index];

  return (
    <GestureDetector gesture={pan}>
      <View
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="adjustable"
        accessibilityValue={{
          text:
            current !== undefined && getItemLabel
              ? getItemLabel(current, index)
              : `${index + 1} / ${data.length}`,
        }}
        accessible
        className={cn('overflow-hidden', className)}
        onAccessibilityAction={({ nativeEvent }) => {
          const target = index + (nativeEvent.actionName === 'increment' ? 1 : -1);
          if (target >= 0 && target <= lastIndex) onIndexChange(target);
        }}
        {...props}
      >
        <View onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
          {width > 0
            ? data.map((item, i) => (
                <Slide
                  key={i}
                  containerWidth={width}
                  forward={forward}
                  inactiveScale={inactiveScale}
                  index={i}
                  progress={progress}
                  step={step}
                  width={itemWidth}
                >
                  {renderItem(item, i)}
                </Slide>
              ))
            : null}
        </View>
      </View>
    </GestureDetector>
  );
}

type SlideProps = {
  children: ReactNode;
  containerWidth: number;
  forward: number;
  inactiveScale: number;
  index: number;
  progress: SharedValue<number>;
  step: number;
  width: number;
};

function Slide({
  children,
  containerWidth,
  forward,
  inactiveScale,
  index,
  progress,
  step,
  width,
}: SlideProps) {
  const style = useAnimatedStyle(() => {
    const offset = index - progress.get();
    const distance = Math.min(Math.abs(offset), 1);

    return {
      transform: [
        { translateX: -forward * offset * step },
        { scale: 1 - distance * (1 - inactiveScale) },
      ],
    };
  });

  // The first slide gives the carousel its height; the others lie on top of it.
  const position =
    index === 0
      ? ({ alignSelf: 'center' } as const)
      : ({ position: 'absolute', top: 0, bottom: 0, left: (containerWidth - width) / 2 } as const);

  return <Animated.View style={[{ width }, position, style]}>{children}</Animated.View>;
}
