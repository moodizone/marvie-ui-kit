import { render, screen } from '@testing-library/react-native';

import { ProgressTile } from '@/components/ui/progress-tile';

describe('ProgressTile', () => {
  it.each([
    [51.6, 52],
    [140, 100],
    [-5, 0],
  ])('announces %d as %d percent', async (value, now) => {
    await render(
      <ProgressTile label="Gym" value={value}>
        💪
      </ProgressTile>,
    );

    const tile = screen.getByRole('progressbar', { name: 'Gym' });
    expect(tile).toHaveAccessibilityValue({ min: 0, max: 100, now });
  });
});
