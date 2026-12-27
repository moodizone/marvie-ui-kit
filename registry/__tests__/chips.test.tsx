import { fireEvent, render, screen } from '@testing-library/react-native';

import { Chips } from '@/components/ui/chips';

const options = [
  { value: 'all', label: 'All' },
  { value: 'party', label: 'Party', icon: '🎉' },
];

describe('Chips', () => {
  it('marks the current choice and reports a new one', async () => {
    const onValueChange = jest.fn();
    await render(
      <Chips
        accessibilityLabel="Place"
        onValueChange={onValueChange}
        options={options}
        value="all"
      />,
    );

    expect(screen.getByRole('radio', { name: 'All' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Party' })).not.toBeChecked();

    await fireEvent.press(screen.getByRole('radio', { name: 'All' }));
    expect(onValueChange).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('radio', { name: 'Party' }));
    expect(onValueChange).toHaveBeenCalledWith('party');
  });

  it('names a tile even though it shows only the icon', async () => {
    await render(
      <Chips
        accessibilityLabel="Place"
        onValueChange={() => {}}
        options={options}
        value="all"
        variant="tile"
      />,
    );

    expect(screen.queryByText('Party')).toBeNull();
    expect(screen.getByRole('radio', { name: 'Party' })).toBeOnTheScreen();
  });
});
