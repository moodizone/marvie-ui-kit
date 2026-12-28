import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { IconTile } from '@/components/ui/icon-tile';

describe('IconTile', () => {
  it('gives the icon a size that fits the tile', async () => {
    const Icon = jest.fn((_props: { color?: string; size?: number }) => null);
    await render(<IconTile icon={Icon} size="lg" />);

    expect(Icon.mock.calls[0]?.[0]).toMatchObject({ size: 62 });
  });

  it.each([
    ['soft', 'bg-coral-soft'],
    ['solid', 'bg-coral-300'],
  ] as const)('uses the %s background', async (variant, className) => {
    await render(<IconTile testID="tile" tone="coral" variant={variant} />);

    expect(screen.getByTestId('tile').props.className).toContain(className);
  });

  it('shows an emoji instead of an icon', async () => {
    await render(
      <IconTile>
        <Text>🍑</Text>
      </IconTile>,
    );

    expect(screen.getByText('🍑')).toBeOnTheScreen();
  });
});
