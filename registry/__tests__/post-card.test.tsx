import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { CommentField } from '@/components/ui/comment-field';
import { PostCard } from '@/components/ui/post-card';

describe('PostCard', () => {
  it('has buttons for comments, likes and sharing', async () => {
    const onCommentsPress = jest.fn();
    const onLikedChange = jest.fn();
    const onSharePress = jest.fn();
    await render(
      <PostCard
        commentsLabel="7 Comments"
        liked
        likesLabel="49 Likes"
        name="Sam"
        onCommentsPress={onCommentsPress}
        onLikedChange={onLikedChange}
        onSharePress={onSharePress}
        shareLabel="Share"
      />,
    );

    await fireEvent.press(screen.getByRole('button', { name: '7 Comments' }));
    await fireEvent.press(screen.getByRole('button', { name: '49 Likes', selected: true }));
    await fireEvent.press(screen.getByRole('button', { name: 'Share' }));

    expect(onCommentsPress).toHaveBeenCalledTimes(1);
    expect(onLikedChange).toHaveBeenCalledWith(false);
    expect(onSharePress).toHaveBeenCalledTimes(1);
  });

  it('shows at most three pictures', async () => {
    await render(
      <PostCard
        images={['one', 'two', 'three', 'four'].map((name) => <Text key={name}>{name}</Text>)}
        name="Sam"
      />,
    );

    expect(screen.getByText('three')).toBeOnTheScreen();
    expect(screen.queryByText('four')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('CommentField', () => {
  it('takes an answer and attachments', async () => {
    const onChangeText = jest.fn();
    const onAttachPress = jest.fn();
    await render(
      <CommentField label="Answer" onAttachPress={onAttachPress} onChangeText={onChangeText} />,
    );

    await fireEvent.changeText(screen.getByLabelText('Answer'), 'Hello');
    await fireEvent.press(screen.getByRole('button', { name: 'Attach a file' }));

    expect(onChangeText).toHaveBeenCalledWith('Hello');
    expect(onAttachPress).toHaveBeenCalledTimes(1);
  });
});
