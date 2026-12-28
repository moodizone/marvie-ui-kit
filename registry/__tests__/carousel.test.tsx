import { fireEvent, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { Carousel, type CarouselProps } from '@/components/ui/carousel';

const slides = ['First', 'Second', 'Third'];

async function renderCarousel(props: Partial<CarouselProps<string>> = {}) {
  const onIndexChange = jest.fn();
  await render(
    <Carousel
      accessibilityLabel="Tour"
      data={slides}
      index={0}
      onIndexChange={onIndexChange}
      renderItem={(slide) => <Text>{slide}</Text>}
      {...props}
    />,
    { wrapper: GestureHandlerRootView },
  );
  return onIndexChange;
}

const swipe = (actionName: 'increment' | 'decrement') =>
  fireEvent(screen.getByLabelText('Tour'), 'accessibilityAction', { nativeEvent: { actionName } });

describe('Carousel', () => {
  it('lets screen readers move through the slides and stops at the ends', async () => {
    const onIndexChange = await renderCarousel();

    await swipe('decrement');
    expect(onIndexChange).not.toHaveBeenCalled();

    await swipe('increment');
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it('says which slide is showing', async () => {
    await renderCarousel({ index: 2, getItemLabel: (slide) => slide });

    expect(screen.getByLabelText('Tour')).toHaveAccessibilityValue({ text: 'Third' });
  });

  it('draws the slides once it knows its width', async () => {
    await renderCarousel();
    expect(screen.queryByText('First')).toBeNull();

    const inner = screen.getByLabelText('Tour').children[0];
    if (!inner || typeof inner === 'string') throw new Error('no inner view');
    await fireEvent(inner, 'layout', { nativeEvent: { layout: { width: 375, height: 0 } } });

    expect(screen.getByText('First')).toBeOnTheScreen();
    expect(screen.getByText('Third')).toBeOnTheScreen();
  });
});
