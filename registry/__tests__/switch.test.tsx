import { fireEvent, render, screen } from '@testing-library/react-native';

import { Switch } from '@/components/ui/switch';

describe('Switch', () => {
  it('announces its state and asks for the opposite one', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <Switch accessibilityLabel="Notifications" checked onCheckedChange={onCheckedChange} />,
    );

    const control = screen.getByRole('switch', { name: 'Notifications' });
    expect(control).toBeChecked();
    await fireEvent.press(control);

    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });

  it('ignores presses when disabled', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <Switch
        accessibilityLabel="Notifications"
        checked={false}
        disabled
        onCheckedChange={onCheckedChange}
      />,
    );

    await fireEvent.press(screen.getByRole('switch'));

    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(screen.getByRole('switch')).toBeDisabled();
  });
});
