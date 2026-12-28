import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { HeroCard } from '@/components/ui/hero-card';

describe('HeroCard', () => {
  it('reads everything on the card as one button', async () => {
    const onPress = jest.fn();
    await render(
      <HeroCard
        endDetail={{ label: '2500 views' }}
        image={<View />}
        onPress={onPress}
        price="$120"
        rating={4}
        startDetail={{ label: 'Barcelona' }}
        title="Walk"
      />,
    );

    await fireEvent.press(
      screen.getByRole('button', {
        name: 'Walk, Barcelona, 2500 views, $120, 4 out of 5 stars',
      }),
    );

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('is a picture when it cannot be pressed', async () => {
    await render(<HeroCard image={<View />} size="sm" title="Walk" />);

    expect(screen.getByRole('image', { name: 'Walk' })).toBeOnTheScreen();
  });
});
