import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { Avatar } from '@/components/ui/avatar';

const source = { uri: 'https://example.com/alice.png' };

describe('Avatar', () => {
  it('names the person and shows the initials without an image', async () => {
    await render(<Avatar alt="Alice Smith" fallback="AS" />);

    expect(screen.getByRole('image', { name: 'Alice Smith' })).toBeOnTheScreen();
    expect(screen.getByText('AS')).toBeOnTheScreen();
  });

  it('goes back to the initials when the image fails', async () => {
    await render(<Avatar alt="Alice Smith" fallback="AS" source={source} />);
    expect(screen.queryByText('AS')).toBeNull();

    const image = screen.getByRole('image').children[0];
    if (!image || typeof image === 'string') throw new Error('no image');
    await act(async () => {
      await fireEvent(image, 'error', { nativeEvent: {} });
    });

    expect(screen.getByText('AS')).toBeOnTheScreen();
  });

  it('is skipped by screen readers when alt is empty', async () => {
    await render(<Avatar alt="" fallback="AS" />);

    expect(screen.queryByRole('image')).toBeNull();
    expect(screen.queryByText('AS')).toBeNull();
  });
});
