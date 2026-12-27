import { Platform, View, type ViewProps } from 'react-native';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';
import { resample } from '@/lib/waveform-samples';

export type WaveformProps = Omit<ViewProps, 'children'> & {
  /** How loud it is over time, 0 to 1. */
  samples: number[];
  /** How much has been played, 0 to 1. */
  progress?: number;
  bars?: number;
  height?: number;
  color?: ThemeColor;
  trackColor?: ThemeColor;
};

/** A recording as a row of bars. Only a picture: put the play button next to it. */
export function Waveform({
  bars = 32,
  className,
  color = '--color-primary',
  height = 32,
  progress = 0,
  samples,
  style,
  trackColor = '--color-chart-track',
  ...props
}: WaveformProps) {
  const [played, rest] = useThemeColors([color, trackColor]);

  return (
    <View
      aria-hidden
      className={cn('flex-row items-center justify-between', className)}
      // Time runs from left to right on players, in every language.
      {...(Platform.OS === 'web' && { dir: 'ltr' })}
      style={[{ direction: 'ltr', height }, style]}
      {...props}
    >
      {resample(samples, bars).map((sample, i) => (
        <View
          key={i}
          style={{
            backgroundColor: (i + 0.5) / bars <= progress ? played : rest,
            borderRadius: 9,
            height: Math.max(sample * height, 3),
            width: 3,
          }}
        />
      ))}
    </View>
  );
}
