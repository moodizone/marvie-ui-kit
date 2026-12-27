import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Header } from '@/components/ui/header';

describe('Header', () => {
  it('goes back', async () => {
    const onBack = jest.fn();
    await render(<Header backLabel="Terug" onBack={onBack} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Terug' }));

    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('shows a title and actions, and no back button without onBack', async () => {
    await render(<Header actions={<Text>Add</Text>} title="Contacts" />);

    expect(screen.getByRole('header', { name: 'Contacts' })).toBeOnTheScreen();
    expect(screen.getByText('Add')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
