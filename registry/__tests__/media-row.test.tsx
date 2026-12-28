import { fireEvent, render, screen } from '@testing-library/react-native';

import { MediaRow } from '@/components/ui/media-row';

describe('MediaRow', () => {
  it.each([
    [74.6, 75],
    [140, 100],
    [-5, 0],
  ])('is one button that says %d percent has been played', async (progress, now) => {
    const onPress = jest.fn();
    await render(
      <MediaRow description="20 min" onPress={onPress} playing progress={progress} title="Intro" />,
    );

    const row = screen.getByRole('button', { name: 'Intro, 20 min', selected: true });
    expect(row).toHaveAccessibilityValue({ min: 0, max: 100, now });
    await fireEvent.press(row);

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
