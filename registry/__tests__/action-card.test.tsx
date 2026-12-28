import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { ActionCard } from '@/components/ui/action-card';

describe('ActionCard', () => {
  it('is one button that starts with the action', async () => {
    const onPress = jest.fn();
    await render(
      <ActionCard
        actionLabel="Start"
        description="20 min"
        label="Basics"
        onPress={onPress}
        title="What is it?"
      />,
    );

    await fireEvent.press(
      screen.getByRole('button', { name: 'Start, What is it?, 20 min, Basics' }),
    );

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('gives other icons a colour, not the name of a theme variable', async () => {
    const Icon = jest.fn((_props: { color?: string }) => <View />);
    await render(<ActionCard actionIcon={Icon} actionLabel="Start" title="Read" />);

    expect(Icon.mock.calls[0]?.[0].color).not.toMatch(/^--/);
  });
});
