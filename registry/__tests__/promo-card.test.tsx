import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { PromoCard } from '@/components/ui/promo-card';

describe('PromoCard', () => {
  it('shows a message with a round button', async () => {
    const onActionPress = jest.fn();
    await render(
      <PromoCard
        actionLabel="OK"
        description="You are on track."
        onActionPress={onActionPress}
        title="Progress"
      />,
    );

    expect(screen.getByText('Progress')).toBeOnTheScreen();
    expect(screen.getByText('You are on track.')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'OK' }));

    expect(onActionPress).toHaveBeenCalledTimes(1);
  });

  it('can be one button as a whole, and hides the picture from screen readers', async () => {
    const onPress = jest.fn();
    await render(
      <PromoCard image={<Text>picture</Text>} onPress={onPress} title="Wake up" tone="coral" />,
    );

    expect(screen.queryByText('picture')).toBeNull();
    expect(screen.getByText('picture', { includeHiddenElements: true })).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Wake up' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
