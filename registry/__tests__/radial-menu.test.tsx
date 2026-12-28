import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useState } from 'react';
import { BackHandler } from 'react-native';

import { UserIcon } from '@/components/ui/icons';
import { RadialMenu } from '@/components/ui/radial-menu';

const onStar = jest.fn();

function Example() {
  const [open, setOpen] = useState(false);
  return (
    <RadialMenu
      items={[
        { label: 'Heart', icon: UserIcon, onPress: () => {} },
        { label: 'Star', icon: UserIcon, tone: 'sunglow', onPress: onStar },
      ]}
      onOpenChange={setOpen}
      open={open}
    />
  );
}

describe('RadialMenu', () => {
  it('opens, runs the chosen action and closes', async () => {
    await render(<Example />);
    expect(screen.queryByRole('menuitem')).toBeNull();

    const button = screen.getByRole('button', { name: 'Open menu' });
    expect(button).toBeCollapsed();
    await fireEvent.press(button);
    expect(screen.getByRole('button', { name: 'Close menu' })).toBeExpanded();

    await fireEvent.press(screen.getByRole('menuitem', { name: 'Star' }));

    expect(onStar).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menuitem')).toBeNull());
  });

  it('closes with Back on Android, and leaves Back alone while closed', async () => {
    const remove = jest.fn();
    const listen = jest.spyOn(BackHandler, 'addEventListener').mockReturnValue({ remove });
    await render(<Example />);
    expect(listen).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: 'Open menu' }));
    const goBack = listen.mock.calls[0]?.[1];
    if (!goBack) throw new Error('Back is not handled');
    await act(async () => {
      expect(goBack({ timeStamp: 0, type: 'hardwareBackPress' })).toBe(true); // true: Android should not leave the screen as well
    });

    expect(screen.getByRole('button', { name: 'Open menu' })).toBeOnTheScreen();
    expect(remove).toHaveBeenCalledTimes(1);
  });
});
