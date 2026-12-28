import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { SelectRow } from '@/components/ui/select-row';

describe('SelectRow', () => {
  it('is one button that says its label, value and state', async () => {
    const onPress = jest.fn();
    await render(
      <SelectRow
        expanded
        label="Spa"
        onPress={onPress}
        startSlot={<Text>😴</Text>}
        value="$1200"
      />,
    );

    const row = screen.getByRole('button', { name: 'Spa, $1200' });
    expect(row).toBeExpanded();
    expect(screen.queryByText('😴')).toBeNull(); // hidden from screen readers
    await fireEvent.press(row);

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
