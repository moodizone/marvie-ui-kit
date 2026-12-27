import { fireEvent, render, screen } from '@testing-library/react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { WaveformTrimmer } from '@/components/ui/waveform-trimmer';
import { formatDuration, resample } from '@/lib/waveform-samples';

test('resample keeps the loudest samples and any number of bars', () => {
  expect(resample([0.1, 0.9, 0.2, 0.4], 2)).toEqual([0.9, 0.4]);
  expect(resample([0.5, 1], 4)).toEqual([0.5, 0.5, 1, 1]);
  expect(resample([], 3)).toEqual([0, 0, 0]);
  expect(resample([2, -1], 2)).toEqual([1, 0]);
});

test.each([
  [0, '0:00'],
  [25, '0:25'],
  [260, '4:20'],
  [59.7, '1:00'],
  [-3, '0:00'],
])('%d seconds is %s', (seconds, text) => {
  expect(formatDuration(seconds)).toBe(text);
});

test('trimming with a screen reader', async () => {
  const onRangeChange = jest.fn();
  const [onCrop, onCut] = [jest.fn(), jest.fn()];
  await render(
    <GestureHandlerRootView>
      <WaveformTrimmer
        duration={100}
        onCrop={onCrop}
        onCut={onCut}
        onRangeChange={onRangeChange}
        range={{ start: 0, end: 50 }}
        samples={[0.2, 0.8]}
      />
    </GestureHandlerRootView>,
  );
  await fireEvent(screen.getByTestId('waveform'), 'layout', {
    nativeEvent: { layout: { width: 400 } },
  });

  const act = (name: string, actionName: string) =>
    fireEvent(screen.getByLabelText(name), 'accessibilityAction', { nativeEvent: { actionName } });

  await act('Start, 0:00', 'increment');
  expect(onRangeChange).toHaveBeenLastCalledWith({ start: 1, end: 50 });
  await act('Start, 0:00', 'decrement');
  expect(onRangeChange).toHaveBeenLastCalledWith({ start: 0, end: 50 });
  await act('End, 0:50', 'decrement');
  expect(onRangeChange).toHaveBeenLastCalledWith({ start: 0, end: 49 });

  await fireEvent.press(screen.getByRole('button', { name: 'Crop' }));
  await fireEvent.press(screen.getByRole('button', { name: 'Cut' }));
  expect(onCrop).toHaveBeenCalledTimes(1);
  expect(onCut).toHaveBeenCalledTimes(1);
});
