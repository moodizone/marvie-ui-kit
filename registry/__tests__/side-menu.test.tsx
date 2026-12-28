import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';

import { SideMenu } from '@/components/ui/side-menu';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

const onShop = jest.fn();

function Example({ initial = false }: { initial?: boolean }) {
  const [open, setOpen] = useState(initial);
  return (
    <SideMenu
      header={<Text>Shelly</Text>}
      items={[{ label: 'Shop', onPress: onShop }]}
      onOpenChange={setOpen}
      open={open}
    >
      <Pressable accessibilityRole="button" onPress={() => setOpen(true)}>
        <Text>Open</Text>
      </Pressable>
    </SideMenu>
  );
}

describe('SideMenu', () => {
  it('hides the menu while closed, and the screen while open', async () => {
    await render(<Example />);
    expect(screen.queryByText('Shelly')).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Open' }));

    expect(screen.getByText('Shelly')).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Open' })).toBeNull();
  });

  it('runs the chosen action and closes', async () => {
    await render(<Example initial />);

    await fireEvent.press(screen.getByRole('menuitem', { name: 'Shop' }));

    expect(onShop).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Open' })).toBeOnTheScreen();
    await waitFor(() => expect(screen.queryByText('Shelly')).toBeNull());
  });

  it('closes when the screen is pressed', async () => {
    await render(<Example initial />);

    await fireEvent.press(screen.getByRole('button', { name: 'Close menu' }));

    expect(screen.queryByRole('button', { name: 'Close menu' })).toBeNull();
  });
});
