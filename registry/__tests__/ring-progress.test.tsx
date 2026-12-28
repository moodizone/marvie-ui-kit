import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { RingProgress } from '@/components/charts/ring-progress';
import { strokeFraction } from '@/lib/stroke-progress';

describe('strokeFraction', () => {
  it.each([
    [0, 0],
    [-5, 0],
    [Number.NaN, 0],
    [50, 0.5],
    [100, 1],
    [140, 1],
  ])('draws %d as %d of the outline', (value, fraction) => {
    expect(strokeFraction(value, 8, 283)).toBeCloseTo(fraction);
  });

  it.each([45, 29, 13])('leaves a gap at 99%% on a ring of radius %d', (radius) => {
    const circumference = 2 * Math.PI * radius;
    const gap = (1 - strokeFraction(99, 8, circumference)) * circumference;

    expect(gap).toBeGreaterThan(8); // the two rounded ends together
  });
});

describe('RingProgress', () => {
  it('describes every ring to screen readers', async () => {
    await render(
      <RingProgress
        data={[
          { label: 'Steps', value: 64.6 },
          { label: 'Food', value: 50 },
        ]}
      />,
    );

    expect(screen.getByRole('image', { name: 'Steps 65%, Food 50%' })).toBeOnTheScreen();
  });

  it('lets the caller write a better description', async () => {
    await render(<RingProgress data={[{ value: 10 }]} accessibilityLabel="Weekly goal" />);

    expect(screen.getByLabelText('Weekly goal')).toBeOnTheScreen();
  });

  it('shows its children in the middle', async () => {
    await render(
      <RingProgress data={[{ value: 80 }]}>
        <Text>80%</Text>
      </RingProgress>,
    );

    expect(screen.getByText('80%')).toBeOnTheScreen();
  });
});
