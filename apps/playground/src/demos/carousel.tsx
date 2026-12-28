import { useState } from 'react';
import { View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import { useDirection } from '@/components/demo-screen';
import { Button } from '@/components/ui/button';
import { Carousel } from '@/components/ui/carousel';
import { PageDots } from '@/components/ui/page-dots';
import { Text } from '@/components/ui/text';

const SLIDES = [
  { title: 'First', className: 'bg-meadow-300' },
  { title: 'Second', className: 'bg-cobalt-300' },
  { title: 'Third', className: 'bg-royal-300' },
];

export function CarouselDemo() {
  const { rtl } = useDirection();
  const [index, setIndex] = useState(0);
  const progress = useSharedValue(0);

  return (
    <View className="-mx-8 gap-6">
      <Carousel
        accessibilityLabel="Examples"
        className="py-4"
        data={SLIDES}
        getItemLabel={(slide) => slide.title}
        index={index}
        onIndexChange={setIndex}
        progress={progress}
        renderItem={(slide) => (
          <View
            className={`h-72 items-center justify-center rounded-card shadow-card ${slide.className}`}
          >
            <Text className="text-white" variant="title">
              {slide.title}
            </Text>
          </View>
        )}
        rtl={rtl}
      />
      <PageDots count={SLIDES.length} index={index} progress={progress} />
      <View className="flex-row gap-3 px-8">
        <Button
          className="flex-1"
          disabled={index === 0}
          onPress={() => setIndex(index - 1)}
          variant="secondary"
        >
          Back
        </Button>
        <Button
          className="flex-1"
          disabled={index === SLIDES.length - 1}
          onPress={() => setIndex(index + 1)}
        >
          Next
        </Button>
      </View>
    </View>
  );
}

export function PageDotsDemo() {
  const [index, setIndex] = useState(0);

  return (
    <>
      <PageDots count={5} index={index} />
      <Button onPress={() => setIndex((index + 1) % 5)} size="sm" variant="secondary">
        Next page
      </Button>
    </>
  );
}
