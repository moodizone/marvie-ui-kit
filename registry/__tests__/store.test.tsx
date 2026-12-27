import { fireEvent, render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { CartItem } from '@/components/ui/cart-item';
import { CartSummary } from '@/components/ui/cart-summary';
import { ProductBanner } from '@/components/ui/product-banner';
import { ProductCard } from '@/components/ui/product-card';

describe.each([
  ['ProductCard', ProductCard],
  ['ProductBanner', ProductBanner],
])('%s', (_name, Product) => {
  it('has separate buttons for the product and the heart', async () => {
    const onPress = jest.fn();
    const onLikedChange = jest.fn();
    await render(
      <Product
        image={<View />}
        liked
        name="Hoodie"
        onLikedChange={onLikedChange}
        onPress={onPress}
        price="$120"
      />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Like Hoodie', selected: true }));
    expect(onLikedChange).toHaveBeenCalledWith(false);
    expect(onPress).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('button', { name: 'Hoodie, $120' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('has no heart without a handler for it', async () => {
    await render(<Product image={<View />} name="Hoodie" price="$120" />);

    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('CartItem', () => {
  it('lets the quantity and the size be changed', async () => {
    const onQuantityPress = jest.fn();
    const onOptionPress = jest.fn();
    await render(
      <CartItem
        image={<View />}
        name="Hoodie"
        onOptionPress={onOptionPress}
        onQuantityPress={onQuantityPress}
        option="M"
        price="$90.00"
        quantity={2}
      />,
    );

    expect(screen.getByText('2x')).toBeOnTheScreen();
    await fireEvent.press(screen.getByRole('button', { name: 'Quantity 2' }));
    await fireEvent.press(screen.getByRole('button', { name: 'Size M' }));

    expect(onQuantityPress).toHaveBeenCalledTimes(1);
    expect(onOptionPress).toHaveBeenCalledTimes(1);
  });

  it('is only text without handlers', async () => {
    await render(<CartItem image={<View />} name="Hoodie" price="$90.00" quantity={1} />);

    expect(screen.getByLabelText('Quantity 1')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });
});

describe('CartSummary', () => {
  it('reads the total as one sentence', async () => {
    await render(<CartSummary delivery="FREE" total="$180.00" />);

    expect(screen.getByLabelText('Total: $180.00')).toBeOnTheScreen();
    expect(screen.getByText('FREE')).toBeOnTheScreen();
  });
});
