import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { Card } from '@/components/ui/card';

describe('Card', () => {
  it('shows its children, and className overrides the padding', async () => {
    await render(
      <Card className="p-2" testID="card">
        <Text>Inside</Text>
      </Card>,
    );

    expect(screen.getByText('Inside')).toBeOnTheScreen();
    const classes = screen.getByTestId('card').props.className.split(' ');
    expect(classes).toContain('p-2');
    expect(classes).not.toContain('p-6');
    expect(classes).toContain('shadow-card');
  });
});
