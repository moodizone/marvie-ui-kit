import { render, screen } from '@testing-library/react-native';

import { Badge } from '@/components/ui/badge';

describe('Badge', () => {
  it('shows the count, and stops at the maximum', async () => {
    const { rerender } = await render(<Badge count={99} />);
    expect(screen.getByText('99')).toBeOnTheScreen();

    await rerender(<Badge count={100} />);
    expect(screen.getByText('99+')).toBeOnTheScreen();
  });
});
