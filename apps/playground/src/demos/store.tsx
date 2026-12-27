import { useState } from 'react';
import { View } from 'react-native';

import { Hoodie } from '@/components/demo-art';
import { TruckIcon } from '@/components/demo-icons';
import { CartItem } from '@/components/ui/cart-item';
import { CartSummary } from '@/components/ui/cart-summary';
import { ProductBanner } from '@/components/ui/product-banner';
import { ProductCard } from '@/components/ui/product-card';
import { Text } from '@/components/ui/text';

const PINK = <Hoodie color="#f4a6cf" shade="#dd86b6" />;
const RED = <Hoodie color="#d8432f" shade="#ab2f20" />;
const YELLOW = <Hoodie color="#f8d14e" shade="#dcae2b" />;

export function ProductCardDemo() {
  const [liked, setLiked] = useState(true);
  const [message, setMessage] = useState('Press a product.');

  return (
    <View className="-mx-1 gap-5">
      <Text>{message}</Text>
      <View className="flex-row gap-5">
        <ProductCard
          className="flex-1"
          image={<View className="flex-1 p-4">{RED}</View>}
          liked={liked}
          name="Red hoodie"
          onLikedChange={setLiked}
          onPress={() => setMessage('Red hoodie')}
          price="$120"
        />
        <ProductCard
          className="flex-1"
          image={<View className="flex-1 p-4">{YELLOW}</View>}
          name="A product with a long name"
          onPress={() => setMessage('Yellow hoodie')}
          price="$90"
        />
      </View>
    </View>
  );
}

export function ProductBannerDemo() {
  const [liked, setLiked] = useState(false);

  return (
    <ProductBanner
      className="-mx-1"
      image={<View className="flex-1 pe-4 pt-4">{PINK}</View>}
      liked={liked}
      name="Pink hoodie"
      onLikedChange={setLiked}
      onPress={() => {}}
      price="$120"
    />
  );
}

export function CartItemDemo() {
  const [quantity, setQuantity] = useState(1);

  return (
    <View className="-mx-1 gap-8">
      <CartItem
        image={<View className="flex-1 p-2">{RED}</View>}
        name="Zip hoodie made of soft cotton"
        onOptionPress={() => {}}
        onQuantityPress={() => setQuantity((quantity % 3) + 1)}
        option="M"
        price="$90.00"
        quantity={quantity}
      />
      <CartItem
        image={<View className="flex-1 p-2">{YELLOW}</View>}
        name="Yellow hoodie"
        price="$90.00"
        quantity={12}
      />
    </View>
  );
}

export function CartSummaryDemo() {
  return (
    <View className="-mx-1 gap-8">
      <CartSummary delivery="FREE" deliveryIcon={TruckIcon} total="$180.00" />
      <CartSummary label="Without delivery:" total="$90.00" />
    </View>
  );
}
