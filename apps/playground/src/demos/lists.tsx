import { useState } from 'react';
import { View } from 'react-native';

import {
  BellIcon,
  ChatIcon,
  ClockIcon,
  HeartIcon,
  HomeIcon,
  MicIcon,
  StarIcon,
} from '@/components/demo-icons';
import { Example } from '@/components/demo-screen';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ContactRow } from '@/components/ui/contact-row';
import { IconTile, type IconTileProps } from '@/components/ui/icon-tile';
import { ListRow } from '@/components/ui/list-row';
import { Switch } from '@/components/ui/switch';
import { Text } from '@/components/ui/text';

const Tile = (props: Pick<IconTileProps, 'icon' | 'tone'>) => (
  <IconTile size="sm" variant="solid" {...props} />
);

export function ListRowDemo() {
  const [message, setMessage] = useState('Press a row.');
  const [stars, setStars] = useState(true);
  const [news, setNews] = useState(false);

  return (
    <View className="-mx-8 gap-6">
      <Text className="px-8">{message}</Text>
      <ListRow
        // The invisible mark keeps the number in order in right-to-left text.
        description={'\u200E+31 20 123 4567\nalice@example.com'}
        onPress={() => setMessage('Alice')}
        startSlot={<Avatar alt="" fallback="🙂" tone="sunglow" />}
        title="Alice Smith"
      />
      <View className="bg-card">
        <ListRow
          onPress={() => setMessage('Likes')}
          separator="edge"
          startSlot={<Tile icon={HeartIcon} tone="coral" />}
          title="Likes"
        />
        <ListRow
          badge={3}
          onPress={() => setMessage('Home')}
          separator="edge"
          startSlot={<Tile icon={HomeIcon} tone="meadow" />}
          title="With a count"
        />
        <ListRow
          disabled
          onPress={() => {}}
          startSlot={<Tile icon={ClockIcon} tone="sunglow" />}
          title="Not available"
        />
      </View>
      <View className="bg-card">
        <ListRow
          endSlot={<Switch accessibilityLabel="Stars" checked={stars} onCheckedChange={setStars} />}
          separator="title"
          startSlot={<Tile icon={StarIcon} tone="sunglow" />}
          title="Stars"
        />
        <ListRow
          endSlot={
            <Switch accessibilityLabel="Notifications" checked={news} onCheckedChange={setNews} />
          }
          startSlot={<Tile icon={BellIcon} tone="cobalt" />}
          title="یک عنوان فارسی"
        />
      </View>
    </View>
  );
}

export function ContactRowDemo() {
  const [message, setMessage] = useState('Press a row.');

  return (
    <View className="-mx-8 gap-4">
      <Text className="px-8">{message}</Text>
      <View>
        <ContactRow
          avatar={<Avatar alt="" fallback="AS" tone="sunglow" />}
          message="Great. I will have a look"
          name="Alice Smith"
          onPress={() => setMessage('Alice')}
          separator
          time="4:20 PM"
          unread={3}
        />
        <ContactRow
          avatar={<Avatar alt="" fallback="🙂" tone="meadow" />}
          message="See you tomorrow"
          name="Ben Okafor"
          onPress={() => setMessage('Ben')}
          seen
          separator
          time="4:05 PM"
        />
        <ContactRow
          avatar={<Avatar alt="" fallback="CW" tone="coral" />}
          message="Sent a voice message"
          messageIcon={MicIcon}
          name="Chloe Wu"
          onPress={() => setMessage('Chloe')}
          separator
          time="Monday"
        />
        <ContactRow
          avatar={<Avatar alt="" fallback="DL" tone="carrot" />}
          message="A long message that does not fit on one line, so the end is cut off"
          messageIcon={ChatIcon}
          name="Someone with a name that is far too long as well"
          onPress={() => setMessage('Dana')}
          separator
          time="Sunday"
          unread={128}
        />
        <ContactRow
          avatar={<Avatar alt="" fallback="س" tone="royal" />}
          message="۰۲۱ ۵۵۵ ۱۲۳۴"
          name="سارا احمدی"
        />
      </View>
    </View>
  );
}

export function BadgeDemo() {
  return (
    <Example title="One, two and too many digits">
      <View className="flex-row items-center gap-3">
        <Badge count={3} />
        <Badge count={12} />
        <Badge count={128} />
      </View>
    </Example>
  );
}
