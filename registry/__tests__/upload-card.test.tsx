import { fireEvent, render, screen } from '@testing-library/react-native';

import { AddCard } from '@/components/ui/add-card';
import { UploadCard } from '@/components/ui/upload-card';

describe('UploadCard', () => {
  it('names its button after the title', async () => {
    const onPress = jest.fn();
    await render(<UploadCard description="Up to 10 MB" onPress={onPress} title="Upload file" />);

    expect(screen.getByText('Up to 10 MB')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Upload file' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('AddCard', () => {
  it('cannot be pressed while disabled', async () => {
    const onPress = jest.fn();
    await render(<AddCard disabled label="Add new item" onPress={onPress} />);

    const card = screen.getByRole('button', { name: 'Add new item' });
    expect(card).toBeDisabled();
    await fireEvent.press(card);

    expect(onPress).not.toHaveBeenCalled();
  });
});
