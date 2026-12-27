import { fireEvent, render, screen } from '@testing-library/react-native';

import { ListRow } from '@/components/ui/list-row';
import { Switch } from '@/components/ui/switch';

describe('ListRow', () => {
  it('is one button that says everything on the row', async () => {
    const onPress = jest.fn();
    await render(
      <ListRow badge={3} description={'+31 20\nsam@example.com'} onPress={onPress} title="Sam" />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Sam, +31 20, sam@example.com, 3' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('cannot be pressed while disabled', async () => {
    const onPress = jest.fn();
    await render(<ListRow disabled onPress={onPress} title="Sam" />);

    const row = screen.getByRole('button', { name: 'Sam' });
    expect(row).toBeDisabled();
    await fireEvent.press(row);

    expect(onPress).not.toHaveBeenCalled();
  });

  it('leaves a switch reachable for screen readers', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <ListRow
        endSlot={
          <Switch accessibilityLabel="Sounds" checked={false} onCheckedChange={onCheckedChange} />
        }
        title="Sounds"
      />,
    );

    expect(screen.queryByRole('button')).toBeNull();
    await fireEvent.press(screen.getByRole('switch', { name: 'Sounds' }));

    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });
});
