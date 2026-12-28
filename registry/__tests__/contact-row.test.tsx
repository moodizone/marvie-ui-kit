import { fireEvent, render, screen } from '@testing-library/react-native';

import { ContactRow } from '@/components/ui/contact-row';

describe('ContactRow', () => {
  it('is one button that says who, what, when and how many are new', async () => {
    const onPress = jest.fn();
    await render(
      <ContactRow message="See you" name="Alice" onPress={onPress} time="4:20 PM" unread={3} />,
    );

    expect(screen.getByText('3')).toBeOnTheScreen();
    await fireEvent.press(
      screen.getByRole('button', { name: 'Alice, See you, 4:20 PM, 3 unread' }),
    );

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('can be unread without a count, or seen, in your own words', async () => {
    const { rerender } = await render(<ContactRow name="Alice" unread unreadLabel="nieuw" />);
    expect(screen.getByLabelText('Alice, nieuw')).toBeOnTheScreen();

    await rerender(<ContactRow name="Alice" seen seenLabel="gezien" unread={0} />);
    expect(screen.getByLabelText('Alice, gezien')).toBeOnTheScreen();
  });

  it('is not a button when there is nothing to press', async () => {
    await render(<ContactRow message="020 666" name="Alice" />);

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.getByLabelText('Alice, 020 666')).toBeOnTheScreen();
  });
});
