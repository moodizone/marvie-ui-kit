import { render, screen } from '@testing-library/react-native';

import { PageDots } from '@/components/ui/page-dots';

describe('PageDots', () => {
  it('says which page is open', async () => {
    await render(<PageDots count={3} index={1} />);

    const dots = screen.getByLabelText('2 / 3');
    expect(dots.children).toHaveLength(3);
  });
});
