import { fireEvent, render, screen } from '@testing-library/react-native';

import { BookedCard } from '@/components/ui/booked-card';

describe('BookedCard', () => {
  it('has a button and a menu button', async () => {
    const onActionPress = jest.fn();
    const onMorePress = jest.fn();
    await render(
      <BookedCard
        actionLabel="Open"
        moreLabel="Options"
        onActionPress={onActionPress}
        onMorePress={onMorePress}
        status="Expiring"
        title="Tonight"
      />,
    );

    expect(screen.getByText('Expiring')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Open' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Options' }));

    expect(onActionPress).toHaveBeenCalledTimes(1);
    expect(onMorePress).toHaveBeenCalledTimes(1);
  });

  it('has no buttons without actions', async () => {
    await render(<BookedCard description="At eight" title="Tonight" />);

    expect(screen.getByText('At eight')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
