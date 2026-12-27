import { type Href, Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { DemoScreen } from '@/components/demo-screen';
import { ArrowIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { demos } from '@/demos';

export default function Home() {
  return (
    <DemoScreen title="Marvie">
      <View className="gap-2.5">
        {Object.entries(demos).map(([name, { title }]) => (
          <Link key={name} asChild href={`/${name}` as Href}>
            <Pressable className="min-h-14 flex-row items-center justify-between rounded-lg bg-muted px-4 active:opacity-80">
              <Text>{title}</Text>
              <ArrowIcon color="--color-muted-foreground" size={20} />
            </Pressable>
          </Link>
        ))}
      </View>
    </DemoScreen>
  );
}
