import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { MediaCard } from '@/components/ui/media-card';

describe('MediaCard', () => {
  it('has separate buttons for the card and the likes', async () => {
    const onPress = jest.fn();
    const onLikedChange = jest.fn();
    await render(
      <MediaCard
        description="On dieting"
        image={<View />}
        likes="42 likes"
        onLikedChange={onLikedChange}
        onPress={onPress}
        title="Weekly"
      />,
    );

    await fireEvent.press(screen.getByRole('button', { name: '42 likes' }));
    expect(onLikedChange).toHaveBeenCalledWith(true);
    expect(onPress).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: 'Weekly, On dieting' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('only shows the likes when they cannot be changed', async () => {
    await render(<MediaCard image={<View />} likes="7 likes" title="Weekly" />);

    expect(screen.getByText('7 likes')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
