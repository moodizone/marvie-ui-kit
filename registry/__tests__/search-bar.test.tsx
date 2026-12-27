import { fireEvent, render, screen } from '@testing-library/react-native';

import { SearchBar } from '@/components/ui/search-bar';

describe('SearchBar', () => {
  it('reports typing and has no filter button by default', async () => {
    const onChangeText = jest.fn();
    await render(<SearchBar onChangeText={onChangeText} />);

    await fireEvent.changeText(screen.getByLabelText('Search'), 'alice');

    expect(onChangeText).toHaveBeenCalledWith('alice');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('opens the filters', async () => {
    const onFilterPress = jest.fn();
    await render(<SearchBar filterLabel="Sort" onFilterPress={onFilterPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Sort' }));

    expect(onFilterPress).toHaveBeenCalledTimes(1);
  });
});
