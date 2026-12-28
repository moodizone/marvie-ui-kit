import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { PlaceCard } from '@/components/ui/place-card';

describe('PlaceCard', () => {
  it('names the rating and opens the map', async () => {
    const onExpandPress = jest.fn();
    await render(
      <PlaceCard
        description="Museum"
        distance="2.1 km"
        duration="25 min"
        image={<View />}
        onExpandPress={onExpandPress}
        rating="4.9"
        title="Old Harbour"
      />,
    );

    expect(screen.getByLabelText('Rating 4.9')).toBeOnTheScreen();
    expect(screen.getByText('25 min')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Open the map' }));

    expect(onExpandPress).toHaveBeenCalledTimes(1);
  });

  it('gives the pin icon a colour, not the name of a theme variable', async () => {
    const Icon = jest.fn((_props: { color?: string }) => <View />);
    await render(<PlaceCard icon={Icon} image={<View />} title="Old Harbour" />);

    expect(Icon.mock.calls[0]?.[0].color).not.toMatch(/^--/);
  });
});
