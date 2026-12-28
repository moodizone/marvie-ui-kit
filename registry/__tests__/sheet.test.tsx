import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Sheet } from '@/components/ui/sheet';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
}));

describe('Sheet', () => {
  it('shows nothing while closed', async () => {
    await render(
      <Sheet accessibilityLabel="Code" onOpenChange={() => {}} open={false}>
        <Text>Content</Text>
      </Sheet>,
    );

    expect(screen.queryByText('Content')).toBeNull();
  });

  it('asks to close when the area outside is pressed', async () => {
    const onOpenChange = jest.fn();
    await render(
      <Sheet accessibilityLabel="Code" closeLabel="Dismiss" onOpenChange={onOpenChange} open>
        <Text>Content</Text>
      </Sheet>,
    );

    expect(screen.getByLabelText('Code')).toBeOnTheScreen();
    await fireEvent.press(screen.getByLabelText('Dismiss'));

    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('stays open when it is not dismissible', async () => {
    const onOpenChange = jest.fn();
    await render(
      <Sheet accessibilityLabel="Code" dismissible={false} onOpenChange={onOpenChange} open>
        <Text>Content</Text>
      </Sheet>,
    );

    await fireEvent.press(screen.getByLabelText('Close'));

    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('goes away after the closing animation', async () => {
    const { rerender } = await render(
      <Sheet accessibilityLabel="Code" onOpenChange={() => {}} open>
        <Text>Content</Text>
      </Sheet>,
    );
    expect(screen.getByText('Content')).toBeOnTheScreen();

    await rerender(
      <Sheet accessibilityLabel="Code" onOpenChange={() => {}} open={false}>
        <Text>Content</Text>
      </Sheet>,
    );

    await waitFor(() => expect(screen.queryByText('Content')).toBeNull());
  });
});
