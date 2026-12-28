import { useState } from 'react';
import { View } from 'react-native';

import { Scene, type SceneName, StreetMap } from '@/components/demo-art';
import {
  ClockIcon,
  CutleryIcon,
  FlameIcon,
  GiftIcon,
  PinIcon,
  StarIcon,
} from '@/components/demo-icons';
import { Example, useDirection } from '@/components/demo-screen';
import { ActionCard } from '@/components/ui/action-card';
import { AddCard } from '@/components/ui/add-card';
import { Avatar } from '@/components/ui/avatar';
import { BookedCard } from '@/components/ui/booked-card';
import { Carousel } from '@/components/ui/carousel';
import { CommentField } from '@/components/ui/comment-field';
import { HeroCard } from '@/components/ui/hero-card';
import { MediaCard } from '@/components/ui/media-card';
import { MediaRow } from '@/components/ui/media-row';
import { PlaceCard } from '@/components/ui/place-card';
import { PostCard } from '@/components/ui/post-card';
import { PromoCard } from '@/components/ui/promo-card';
import { Text } from '@/components/ui/text';
import { UploadCard } from '@/components/ui/upload-card';

const PLACES: { place: string; title: string; views: string; scene: SceneName }[] = [
  { place: 'Barcelona', title: 'Natural walk to the top', views: '2500', scene: 'hills' },
  { place: 'Utah', title: 'Down into the canyon', views: '1820', scene: 'canyon' },
  { place: 'Bled', title: 'Once around the lake', views: '940', scene: 'lake' },
];

export function HeroCardDemo() {
  const { rtl } = useDirection();
  const [index, setIndex] = useState(0);

  return (
    <>
      <Example title="In a carousel">
        <Carousel
          accessibilityLabel="Places"
          className="-mx-8 pb-4"
          data={PLACES}
          getItemLabel={(item) => item.title}
          index={index}
          onIndexChange={setIndex}
          renderItem={(item) => (
            <HeroCard
              endDetail={{ icon: FlameIcon, label: item.views }}
              image={<Scene name={item.scene} />}
              price="$120"
              rating={4}
              startDetail={{ icon: PinIcon, label: item.place }}
              title={item.title}
            />
          )}
          rtl={rtl}
        />
      </Example>
      <Example title="Small">
        <View className="flex-row gap-5">
          <HeroCard
            image={<Scene name="lake" />}
            onPress={() => {}}
            size="sm"
            title="When you wake up"
          />
          <HeroCard
            image={<Scene name="canyon" />}
            onPress={() => {}}
            size="sm"
            title="When you wake up"
          />
        </View>
      </Example>
      <Example title="Only a picture">
        <HeroCard
          accessibilityLabel="Hills"
          className="aspect-video"
          image={<Scene name="hills" />}
        />
      </Example>
    </>
  );
}

export function AddCardDemo() {
  const [count, setCount] = useState(0);

  return (
    <>
      <View className="flex-row gap-5">
        <AddCard className="flex-1" label="Add new item" onPress={() => setCount(count + 1)} />
        <AddCard className="flex-1" disabled label="Not available" />
      </View>
      <Text>Pressed {count} times</Text>
    </>
  );
}

const Emoji = ({ value }: { value: string }) => (
  <View className="flex-1 items-center justify-end">
    <Text className="text-[88px] leading-[104px]">{value}</Text>
  </View>
);

export function PromoCardDemo() {
  const [message, setMessage] = useState('Press a card.');

  return (
    <View className="-mx-1 gap-5">
      <Text>{message}</Text>
      <PromoCard
        actionLabel="ok"
        description="It looks like you are on track. Please continue to follow your daily plan"
        icon={StarIcon}
        onActionPress={() => setMessage('OK')}
        title="Weekly Progress"
      />
      <PromoCard
        align="center"
        description="It looks like you are on track. Please continue to follow your daily plan"
        icon={GiftIcon}
        shapes
        title="Weekly progress"
        tone="sunglow"
      />
      <PromoCard
        image={
          <View className="flex-1 items-end justify-end pe-4 pb-2">
            <Text className="text-[88px] leading-[104px]">🐰🐻</Text>
          </View>
        }
        onPress={() => setMessage('Wide card')}
        shapes
        title="When you wake up"
        tone="coral"
      />
      <View className="flex-row gap-5">
        <PromoCard
          className="flex-1"
          image={<Emoji value="🐨" />}
          onPress={() => setMessage('Koala')}
          title="When you wake up"
        />
        <PromoCard
          className="h-[210px] flex-1"
          image={<Emoji value="🐥" />}
          onPress={() => setMessage('Chick')}
          title="When you wake up"
          tone="sunglow"
        />
      </View>
    </View>
  );
}

export function UploadCardDemo() {
  const [count, setCount] = useState(0);

  return (
    <View className="-mx-1 gap-5">
      <UploadCard
        description="Choose a photo from your phone. It can be up to 10 MB."
        onPress={() => setCount(count + 1)}
        title="Upload file"
      />
      <Text>Pressed {count} times</Text>
    </View>
  );
}

export function MediaCardDemo() {
  const [liked, setLiked] = useState(false);

  return (
    <View className="-mx-1 gap-5">
      <MediaCard
        description="Weekly progress on dieting"
        image={<Scene name="lake" />}
        liked={liked}
        likes={`${liked ? 43 : 42} likes`}
        onLikedChange={setLiked}
        onPress={() => {}}
        title="Weekly progress"
      />
      <MediaCard
        image={<Scene name="hills" />}
        likes="7 likes"
        title="A title that is too long to fit next to the likes"
      />
    </View>
  );
}

export function MediaRowDemo() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <View className="-mx-1 gap-5">
      {(
        [
          ['meadow', '🐨', 75],
          ['sunglow', '🐥', 40],
          ['coral', '🐰', 0],
          ['cobalt', '🐳', 100],
          ['royal', '🐙', 15],
          ['carrot', '🦊', 60],
        ] as const
      ).map(([tone, emoji, progress]) => (
        <MediaRow
          description="20 min"
          image={emoji}
          key={tone}
          onPress={() => setPlaying(playing === tone ? null : tone)}
          playing={playing === tone}
          progress={progress}
          title="Booked for 8 PM"
          tone={tone}
        />
      ))}
    </View>
  );
}

export function BookedCardDemo() {
  const [message, setMessage] = useState('Press a button.');

  return (
    <View className="-mx-1 gap-5">
      <Text>{message}</Text>
      <BookedCard
        actionLabel="Open"
        image="🐥"
        onActionPress={() => setMessage('Open')}
        onMorePress={() => setMessage('More')}
        status="Offer expiring soon"
        title="Booked for 8 PM"
      />
      <BookedCard
        description="This is an event manager that will help you choose the most interesting exhibition."
        image={<Scene name="canyon" />}
        onMorePress={() => setMessage('More')}
        title="Booked for 8 PM"
      />
      <BookedCard description="Nothing to press here." image="🎟️" title="یک عنوان فارسی" />
    </View>
  );
}

export function ActionCardDemo() {
  const [count, setCount] = useState(0);

  return (
    <View className="-mx-1 gap-5">
      <View className="flex-row gap-5">
        <ActionCard
          actionLabel="Start"
          className="flex-1"
          description="20 min"
          icon={ClockIcon}
          label="Introduction"
          onPress={() => setCount(count + 1)}
          title="What is it?"
        />
        <ActionCard
          actionLabel="Start"
          className="flex-1"
          description="35 min"
          icon={StarIcon}
          label="Practice"
          onPress={() => setCount(count + 1)}
          title="A title on two lines"
          tone="coral"
        />
      </View>
      <Text>Pressed {count} times</Text>
    </View>
  );
}

export function PlaceCardDemo() {
  const [message, setMessage] = useState('Press the button on the map.');

  return (
    <View className="-mx-1 gap-5">
      <PlaceCard
        description="American kitchen"
        distance="2.1 km"
        duration="25 - 30 min"
        icon={CutleryIcon}
        image={<StreetMap />}
        onExpandPress={() => setMessage('Open the map')}
        rating="4.9"
        title="Corner Diner"
      />
      <Text>{message}</Text>
      <PlaceCard
        description="Museum"
        image={<StreetMap />}
        title="Only what is needed"
        tone="royal"
      />
    </View>
  );
}

const TEXT =
  'We’re interested in your ideas and would be glad to build something bigger out of it.';

export function PostCardDemo() {
  const [liked, setLiked] = useState(false);
  const [message, setMessage] = useState('');
  const alice = <Avatar alt="" className="h-12 w-12" fallback="👩🏻" tone="coral" />;

  return (
    <View className="-mx-1 gap-5">
      <PostCard
        avatar={alice}
        commentsLabel="7 Comments"
        detail="20 April at 4:20 PM"
        footer={
          <CommentField
            avatar={<Avatar alt="" fallback="👨🏻" size="sm" />}
            onAttachPress={() => setMessage('Attach')}
            onSubmitEditing={(event) => setMessage(event.nativeEvent.text)}
          />
        }
        images={[
          <Scene key="hills" name="hills" />,
          <Scene key="lake" name="lake" />,
          <Scene key="canyon" name="canyon" />,
        ]}
        liked={liked}
        likesLabel={`${liked ? 50 : 49} Likes`}
        name="Alice Smith"
        onCommentsPress={() => setMessage('Comments')}
        onLikedChange={setLiked}
        onSharePress={() => setMessage('Share')}
        shareLabel="Share"
        text={TEXT}
      />
      {message ? <Text>{message}</Text> : null}
      <PostCard
        avatar={alice}
        detail="Great. I will have a look"
        name="Alice Smith"
        text={TEXT}
        time="4:20 PM"
      />
      <PostCard avatar={alice} images={<Scene name="lake" />} name="One picture" />
    </View>
  );
}
