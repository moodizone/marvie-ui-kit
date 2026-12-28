import { useState } from 'react';
import { View } from 'react-native';

import { ChartCard } from '@/components/charts/chart-card';
import { Heatmap } from '@/components/charts/heatmap';
import { Example } from '@/components/demo-screen';
import { Button } from '@/components/ui/button';
import { ChatBubble } from '@/components/ui/chat-bubble';
import { EmptyState } from '@/components/ui/empty-state';
import { PaymentCard } from '@/components/ui/payment-card';
import { RadioList } from '@/components/ui/radio-list';
import { Rating } from '@/components/ui/rating';
import { Stepper } from '@/components/ui/stepper';
import { Steps } from '@/components/ui/steps';
import { Text } from '@/components/ui/text';

export function StepperDemo() {
  const [value, setValue] = useState(2);
  const [minutes, setMinutes] = useState(30);

  return (
    <>
      <Example title="1 to 5">
        <Stepper max={5} min={1} onValueChange={setValue} value={value} />
      </Example>
      <Example title="In steps of 10">
        <Stepper
          decreaseLabel="10 minutes less"
          formatValue={(number) => `${number} min`}
          increaseLabel="10 minutes more"
          onValueChange={setMinutes}
          step={10}
          value={minutes}
        />
      </Example>
    </>
  );
}

export function RadioListDemo() {
  const [value, setValue] = useState('home');
  return (
    <RadioList
      accessibilityLabel="Address"
      onValueChange={setValue}
      options={[
        {
          value: 'home',
          label: 'Home',
          description: '12 Canal Street, Amsterdam',
          startSlot: <Text className="text-2xl">🏠</Text>,
        },
        {
          value: 'work',
          label: 'Work',
          description: '8 Station Square, Amsterdam',
          startSlot: <Text className="text-2xl">🏢</Text>,
        },
        { value: 'other', label: 'Pick it up myself' },
      ]}
      value={value}
    />
  );
}

export function ChatBubbleDemo() {
  return (
    <View className="gap-3">
      <ChatBubble text="Did you see the plans for the summer trip?" time="4:18 PM" />
      <ChatBubble fromMe text="Just now. I love the second route!" time="4:20 PM" />
    </View>
  );
}

export function RatingDemo() {
  const [value, setValue] = useState(3);
  return (
    <>
      <Example title="To choose">
        <Rating onValueChange={setValue} size={32} value={value} />
      </Example>
      <Example title="To show">
        <Rating size={16} value={value} />
      </Example>
    </>
  );
}

export function EmptyStateDemo() {
  return (
    <EmptyState description="Everything you order shows up here." image="🛍️" title="No orders yet">
      <Button>Go to the store</Button>
    </EmptyState>
  );
}

export function PaymentCardDemo() {
  return (
    <>
      <PaymentCard expires="08/29" holder="Alice Smith" last4="4242" name="Everyday card" />
      <PaymentCard
        expires="02/28"
        holder="Alice Smith"
        last4="1881"
        name="Travel card"
        tone="cobalt"
      />
    </>
  );
}

export function StepsDemo() {
  return (
    <Steps
      current={1}
      items={[
        { title: 'Order placed', description: '20 April at 4:20 PM' },
        { title: 'Packed' },
        { title: 'On its way', description: 'Expected on 23 April' },
        { title: 'Delivered' },
      ]}
    />
  );
}

export function HeatmapDemo() {
  return (
    <ChartCard title="Last twelve weeks">
      <Heatmap
        data={Array.from({ length: 80 }, (_, i) => Math.round(Math.abs(Math.sin(i)) * 60))}
      />
    </ChartCard>
  );
}
