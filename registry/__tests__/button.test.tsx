import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Button } from '@/components/ui/button';

describe('Button', () => {
  it('is announced as a button with its label and responds to a press', async () => {
    const onPress = jest.fn();
    await render(<Button onPress={onPress}>Sign in</Button>);

    await fireEvent.press(screen.getByRole('button', { name: 'Sign in' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses and tells screen readers when disabled', async () => {
    const onPress = jest.fn();
    await render(
      <Button disabled onPress={onPress}>
        Sign in
      </Button>,
    );

    const button = screen.getByRole('button');
    await fireEvent.press(button);

    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
  });

  it('puts startIcon before the label and endIcon after it', async () => {
    await render(
      <Button startIcon={<View testID="start" />} endIcon={<View testID="end" />}>
        Next
      </Button>,
    );

    const order = screen
      .getByRole('button')
      .children.map((child) =>
        typeof child === 'string' ? child : (child.props.testID ?? 'label'),
      );

    expect(order).toEqual(['start', 'label', 'end']);
  });

  it('accepts a label made of text and numbers', async () => {
    await render(<Button>Save {3} items</Button>);

    expect(screen.getByText('Save 3 items')).toBeOnTheScreen();
  });

  it('lets className override the defaults', async () => {
    await render(<Button className="rounded-full">Go</Button>);

    const { className } = screen.getByRole('button').props;
    expect(className).toContain('rounded-full');
    expect(className).not.toContain('rounded-lg');
  });
});
