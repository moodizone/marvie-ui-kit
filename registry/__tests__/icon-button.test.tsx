import { fireEvent, render, screen } from '@testing-library/react-native';

import { IconButton } from '@/components/ui/icon-button';
import { SearchIcon } from '@/components/ui/icons';

describe('IconButton', () => {
  it('is announced by its label and responds to a press', async () => {
    const onPress = jest.fn();
    await render(<IconButton accessibilityLabel="Search" icon={SearchIcon} onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Search' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('gives the icon a size and a colour', async () => {
    const Icon = jest.fn((_props: { color?: string; size?: number }) => null);
    await render(<IconButton accessibilityLabel="Search" icon={Icon} iconSize={30} />);

    expect(Icon.mock.calls[0]?.[0]).toEqual({ color: expect.any(String), size: 30 });
  });
});
