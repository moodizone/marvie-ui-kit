import { fireEvent, render, screen } from '@testing-library/react-native';

import { UserIcon } from '@/components/ui/icons';
import { TabBar } from '@/components/ui/tab-bar';

let mockBottom = 0;
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: mockBottom, left: 0 }),
}));

const items = ['Home', 'Chat', 'Profile'].map((label) => ({
  value: label.toLowerCase(),
  label,
  icon: UserIcon,
}));

describe('TabBar', () => {
  it.each(['plain', 'circle'] as const)('says which tab is selected (%s)', async (variant) => {
    const onValueChange = jest.fn();
    await render(
      <TabBar items={items} onValueChange={onValueChange} value="home" variant={variant} />,
    );

    expect(screen.getAllByRole('tab')).toHaveLength(3);
    expect(screen.getByRole('tab', { name: 'Home' })).toBeSelected();
    expect(screen.getByRole('tab', { name: 'Chat' })).not.toBeSelected();
    await fireEvent.press(screen.getByRole('tab', { name: 'Chat' }));

    expect(onValueChange).toHaveBeenCalledWith('chat');
  });

  it("stays clear of the phone's own buttons", async () => {
    mockBottom = 48;
    await render(<TabBar items={items} onValueChange={() => {}} testID="bar" value="home" />);

    expect(screen.getByTestId('bar')).toHaveStyle({ paddingBottom: 48 });
  });
});
