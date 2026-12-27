import { useState } from 'react';
import { View } from 'react-native';

import { Example } from '@/components/demo-screen';
import { Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { IconButton } from '@/components/ui/icon-button';
import { IconTile } from '@/components/ui/icon-tile';
import {
  ArrowIcon,
  EyeIcon,
  LockIcon,
  SearchIcon,
  SlidersIcon,
  UserIcon,
} from '@/components/ui/icons';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';

const TONES = ['coral', 'carrot', 'sunglow', 'meadow', 'cobalt', 'royal'] as const;

export function TextDemo() {
  return (
    <>
      <Text variant="display">Display</Text>
      <Text variant="subtitle">Subtitle under a title</Text>
      <Text variant="title">Title of a card</Text>
      <Text>Body text, long enough to wrap onto a second line on a phone.</Text>
      <Text variant="label">Label</Text>
      <Text variant="small">Small</Text>
      <Text variant="caption">Caption</Text>
      <Text variant="title">سلام دنیا، این یک عنوان است</Text>
    </>
  );
}

export function IconButtonDemo() {
  return (
    <>
      <Example title="Primary, secondary, ghost">
        <View className="flex-row gap-3">
          <IconButton accessibilityLabel="Filters" icon={SlidersIcon} variant="primary" />
          <IconButton accessibilityLabel="Next" icon={ArrowIcon} />
          <IconButton accessibilityLabel="Search" icon={SearchIcon} variant="ghost" />
        </View>
      </Example>
      <Example title="Small, disabled">
        <View className="flex-row gap-3">
          <IconButton accessibilityLabel="Next" icon={ArrowIcon} size="sm" />
          <IconButton accessibilityLabel="Next" disabled icon={ArrowIcon} variant="primary" />
        </View>
      </Example>
    </>
  );
}

export function IconTileDemo() {
  return (
    <>
      <Example title="Soft">
        <View className="flex-row gap-2.5">
          {TONES.map((tone) => (
            <IconTile key={tone} icon={UserIcon} tone={tone} />
          ))}
        </View>
      </Example>
      <Example title="Solid, small">
        <View className="flex-row gap-2.5">
          {TONES.map((tone) => (
            <IconTile key={tone} icon={LockIcon} size="sm" tone={tone} variant="solid" />
          ))}
        </View>
      </Example>
      <Example title="Large, and with an emoji">
        <View className="flex-row gap-2.5">
          <IconTile icon={EyeIcon} size="lg" tone="cobalt" />
          <IconTile size="lg" tone="carrot">
            <Text className="text-4xl">🍑</Text>
          </IconTile>
        </View>
      </Example>
    </>
  );
}

export function AvatarDemo() {
  return (
    <>
      <Example title="Initials and emoji">
        <View className="flex-row items-center gap-3">
          <Avatar alt="Alice Smith" fallback="AS" tone="sunglow" />
          <Avatar alt="Ben Okafor" fallback="🙂" tone="meadow" />
          <Avatar alt="Chloe Wu" fallback="CW" size="sm" tone="coral" />
        </View>
      </Example>
      <Example title="Square, and an image that fails to load">
        <View className="flex-row items-center gap-3">
          <Avatar alt="Dana Lee" fallback="DL" shape="square" size="lg" tone="muted" />
          <Avatar
            alt="Eli Marsh"
            fallback="EM"
            source={{ uri: 'http://localhost/none.png' }}
            tone="royal"
          />
        </View>
      </Example>
    </>
  );
}

export function SwitchDemo() {
  const [first, setFirst] = useState(true);
  const [second, setSecond] = useState(false);

  return (
    <Card className="gap-5">
      <View className="flex-row items-center justify-between">
        <Text>Notifications</Text>
        <Switch accessibilityLabel="Notifications" checked={first} onCheckedChange={setFirst} />
      </View>
      <View className="flex-row items-center justify-between">
        <Text>Messages</Text>
        <Switch accessibilityLabel="Messages" checked={second} onCheckedChange={setSecond} />
      </View>
      <View className="flex-row items-center justify-between">
        <Text>Not available</Text>
        <Switch accessibilityLabel="Not available" checked disabled onCheckedChange={() => {}} />
      </View>
    </Card>
  );
}

export function CardDemo() {
  return (
    <Card className="gap-2">
      <Text variant="title">Weekly progress</Text>
      <Text className="text-muted-foreground">
        A rounded surface with a soft shadow. Put anything inside.
      </Text>
    </Card>
  );
}
