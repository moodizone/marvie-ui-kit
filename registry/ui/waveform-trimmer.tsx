import { useState } from 'react';
import { Platform, Pressable, View, type ViewProps } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';

import { CloseIcon, CropIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';
import { formatDuration, resample } from '@/lib/waveform-samples';

/** Seconds. */
export type TrimRange = { start: number; end: number };

export type WaveformTrimmerProps = Omit<ViewProps, 'children'> & {
  /** How loud it is over time, 0 to 1. */
  samples: number[];
  /** Seconds. */
  duration: number;
  range: TrimRange;
  onRangeChange: (range: TrimRange) => void;
  /** Keep only the chosen part. */
  onCrop: () => void;
  /** Remove the chosen part. */
  onCut: () => void;
  /** How far it has been played, in seconds. Defaults to the end. */
  position?: number;
  cropLabel?: string;
  cutLabel?: string;
  startLabel?: string;
  endLabel?: string;
};

/** From the start of one bar to the start of the next. */
const STEP = 10;
const BAR = 4;
const WAVE = 120;
/** The window needs room for its two buttons. */
const MIN_WINDOW = 56;
const HANDLE = 28;

/**
 * Chooses a part of a recording: drag its sides, or drag the middle to move it. This draws the samples
 * it gets and reports the choice. Cutting the sound itself is up to your app.
 */
export function WaveformTrimmer({
  className,
  cropLabel = 'Crop',
  cutLabel = 'Cut',
  duration,
  endLabel = 'End',
  onCrop,
  onCut,
  onRangeChange,
  position = duration,
  range,
  samples,
  startLabel = 'Start',
  style,
  ...props
}: WaveformTrimmerProps) {
  const [width, setWidth] = useState(0);
  const [inside, outside, rest] = useThemeColors([
    '--color-coral-300',
    '--color-sunglow-300',
    '--color-chart-track',
  ]);
  const bars = resample(samples, Math.max(Math.floor(width / STEP), 0));
  const perSecond = duration > 0 ? width / duration : 0;
  const left = range.start * perSecond;
  const right = range.end * perSecond;
  const shortest = perSecond > 0 ? Math.min(MIN_WINDOW / perSecond, duration) : 0;

  const change = (from: TrimRange, side: 'start' | 'end' | 'both', seconds: number) => {
    if (side === 'both') {
      const move = Math.min(Math.max(seconds, -from.start), duration - from.end);
      onRangeChange({ start: from.start + move, end: from.end + move });
    } else if (side === 'start') {
      const start = Math.min(Math.max(from.start + seconds, 0), from.end - shortest);
      onRangeChange({ ...from, start });
    } else {
      const end = Math.max(Math.min(from.end + seconds, duration), from.start + shortest);
      onRangeChange({ ...from, end });
    }
  };

  return (
    <View
      className={cn('gap-3', className)}
      // Time runs from left to right on players, in every language.
      {...(Platform.OS === 'web' && { dir: 'ltr' })}
      style={[{ direction: 'ltr' }, style]}
      {...props}
    >
      <View style={{ height: 300 }}>
        <View
          className="flex-1"
          onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
          testID="waveform"
        >
          <View
            aria-hidden
            className="absolute inset-x-0 top-[90px] flex-row items-center"
            style={{ height: WAVE }}
          >
            {bars.map((sample, i) => {
              const middle = i * STEP + BAR / 2;
              const chosen = middle >= left && middle <= right;
              const played = middle <= position * perSecond;
              return (
                <View
                  key={i}
                  style={{
                    backgroundColor: chosen ? inside : played ? outside : rest,
                    borderRadius: BAR,
                    height: Math.max(sample * WAVE, BAR),
                    marginEnd: STEP - BAR,
                    width: BAR,
                  }}
                />
              );
            })}
          </View>
          {width > 0 ? (
            <View className="absolute top-0 bottom-0" style={{ start: left, width: right - left }}>
              <Text className="absolute inset-x-[-20px] top-0 text-center" variant="small">
                {cropLabel}
              </Text>
              <View className="absolute inset-x-0 top-[30px] h-[240px] overflow-hidden rounded-tile border border-coral-300/30 bg-linear-to-b bg-sunglow-300/20 from-sunglow-300/30 to-coral-300/30" />
              <Drag
                className="absolute inset-x-0 top-[80px] bottom-[80px]"
                onDrag={(from, seconds) => change(from, 'both', seconds)}
                perSecond={perSecond}
                range={range}
              />
              {(['start', 'end'] as const).map((side) => (
                <Drag
                  className="absolute top-[80px] bottom-[80px] items-center justify-center"
                  key={side}
                  label={`${side === 'start' ? startLabel : endLabel}, ${formatDuration(range[side])}`}
                  onDrag={(from, seconds) => change(from, side, seconds)}
                  perSecond={perSecond}
                  range={range}
                  style={{ width: HANDLE, [side]: -HANDLE / 2 }}
                >
                  <View className="h-9 w-1.5 rounded-full bg-coral-300" />
                </Drag>
              ))}
              <Pressable
                accessibilityLabel={cropLabel}
                accessibilityRole="button"
                className="absolute inset-x-[5px] top-[35px] h-11 items-center justify-center rounded-full bg-sunglow-300 shadow-card active:opacity-80"
                onPress={onCrop}
              >
                <CropIcon color="#ffffff" size={20} />
              </Pressable>
              <Pressable
                accessibilityLabel={cutLabel}
                accessibilityRole="button"
                className="absolute inset-x-[5px] top-[221px] h-11 items-center justify-center rounded-full bg-coral-300 shadow-card active:opacity-80"
                onPress={onCut}
              >
                <CloseIcon color="#ffffff" size={20} />
              </Pressable>
              <Text className="absolute inset-x-[-20px] bottom-0 text-center" variant="small">
                {cutLabel}
              </Text>
            </View>
          ) : null}
        </View>
        <View
          className="absolute inset-x-4 top-[236px] flex-row justify-between"
          pointerEvents="none"
        >
          {/* Out of the way when the window is on top of them. */}
          <Text className={cn('text-muted-foreground', left < 60 && 'opacity-0')} variant="small">
            {formatDuration(range.start)}
          </Text>
          <Text
            className={cn('text-muted-foreground', right > width - 60 && 'opacity-0')}
            variant="small"
          >
            {formatDuration(range.end)}
          </Text>
        </View>
      </View>
    </View>
  );
}

type DragProps = ViewProps & {
  label?: string;
  /** The range when the drag began, and how far the finger is from there. */
  onDrag: (from: TrimRange, seconds: number) => void;
  perSecond: number;
  range: TrimRange;
};

function Drag({ children, label, onDrag, perSecond, range, ...props }: DragProps) {
  // Kept while a finger is down, so that rounding never adds up.
  const [from, setFrom] = useState(range);

  const move = (distance: number) => {
    if (perSecond > 0) onDrag(from, distance / perSecond);
  };
  const pan = Gesture.Pan()
    // Only sideways, so the page can still scroll.
    .activeOffsetX([-4, 4])
    .failOffsetY([-12, 12])
    .onBegin(() => {
      scheduleOnRN(setFrom, range);
    })
    .onUpdate(({ translationX }) => {
      scheduleOnRN(move, translationX);
    });

  return (
    <GestureDetector gesture={pan}>
      <View
        {...(label && {
          accessible: true,
          accessibilityLabel: label,
          accessibilityRole: 'adjustable',
          accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }],
          onAccessibilityAction: (event) =>
            onDrag(range, event.nativeEvent.actionName === 'increment' ? 1 : -1),
        })}
        {...props}
      >
        {children}
      </View>
    </GestureDetector>
  );
}
