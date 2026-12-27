import { fireEvent, render, screen } from '@testing-library/react-native';

import { Heatmap } from '@/components/charts/heatmap';
import { ChatBubble } from '@/components/ui/chat-bubble';
import { EmptyState } from '@/components/ui/empty-state';
import { PaymentCard } from '@/components/ui/payment-card';
import { RadioList } from '@/components/ui/radio-list';
import { Rating } from '@/components/ui/rating';
import { Stepper } from '@/components/ui/stepper';
import { Steps } from '@/components/ui/steps';

test('stepper stays between its limits', async () => {
  const onValueChange = jest.fn();
  const { rerender } = await render(
    <Stepper max={10} min={0} onValueChange={onValueChange} step={4} value={8} />,
  );
  await fireEvent.press(screen.getByRole('button', { name: 'One more' }));
  expect(onValueChange).toHaveBeenLastCalledWith(10);

  await rerender(<Stepper max={10} min={0} onValueChange={onValueChange} value={0} />);
  expect(screen.getByRole('button', { name: 'One less' })).toBeDisabled();
});

test('radio list tells which option is chosen', async () => {
  const onValueChange = jest.fn();
  await render(
    <RadioList
      onValueChange={onValueChange}
      options={[
        { value: 'home', label: 'Home', description: '12 Canal Street' },
        { value: 'work', label: 'Work' },
      ]}
      value="home"
    />,
  );

  expect(screen.getByRole('radio', { name: 'Home, 12 Canal Street' })).toBeChecked();
  await fireEvent.press(screen.getByRole('radio', { name: 'Work' }));
  expect(onValueChange).toHaveBeenCalledWith('work');
});

test('rating: a picture, or stars to press', async () => {
  const onValueChange = jest.fn();
  const { rerender } = await render(<Rating value={3} />);
  expect(screen.getByRole('image', { name: '3 of 5 stars' })).toBeOnTheScreen();

  await rerender(<Rating onValueChange={onValueChange} value={3} />);
  await fireEvent.press(screen.getByRole('radio', { name: '5 of 5 stars' }));
  expect(onValueChange).toHaveBeenCalledWith(5);
});

test('steps say what is done', async () => {
  await render(<Steps current={0} items={[{ title: 'Placed' }, { title: 'Delivered' }]} />);
  expect(screen.getByLabelText('Placed, done')).toBeOnTheScreen();
  expect(screen.getByLabelText('Delivered')).toBeOnTheScreen();
});

test('payment card reads the digits one by one', async () => {
  await render(<PaymentCard expires="08/29" holder="Alice" last4="4242" name="Everyday" />);
  expect(screen.getByLabelText('Everyday, 4 2 4 2, 08/29')).toBeOnTheScreen();
});

test('the rest shows its text', async () => {
  await render(
    <>
      <ChatBubble fromMe text="Hello" time="4:20 PM" />
      <EmptyState description="Buy something" image="🛍️" title="No orders" />
      <Heatmap data={[1, 0, 3]} />
      <Heatmap data={[]} />
    </>,
  );
  for (const text of ['Hello', '4:20 PM', 'No orders', 'Buy something']) {
    expect(screen.getByText(text)).toBeOnTheScreen();
  }
  expect(screen.getByRole('image', { name: '1, 0, 3' })).toBeOnTheScreen();
});
