import { useState } from 'react';
import { View } from 'react-native';

import { BellIcon, ChatIcon, HeartIcon, HomeIcon, StarIcon } from '@/components/demo-icons';
import { DemoScreen, Directed, Example, useDirection } from '@/components/demo-screen';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/ui/header';
import { IconButton } from '@/components/ui/icon-button';
import { PlusIcon, SearchIcon } from '@/components/ui/icons';
import { RadialMenu } from '@/components/ui/radial-menu';
import { SideMenu } from '@/components/ui/side-menu';
import { TabBar } from '@/components/ui/tab-bar';
import { Text } from '@/components/ui/text';

const TABS = [
  { value: 'likes', label: 'Likes', icon: HeartIcon },
  { value: 'home', label: 'Home', icon: HomeIcon },
  { value: 'chat', label: 'Chat', icon: ChatIcon },
  { value: 'news', label: 'Notifications', icon: BellIcon },
  { value: 'saved', label: 'Saved', icon: StarIcon },
];

export function TabBarDemo() {
  const [tab, setTab] = useState('home');

  return (
    <View className="-mx-8 gap-6">
      {[5, 4, 3].map((count) => (
        <TabBar items={TABS.slice(0, count)} key={count} onValueChange={setTab} value={tab} />
      ))}
      <TabBar items={TABS.slice(0, 3)} onValueChange={setTab} value={tab} variant="circle" />
      <Text className="px-8 text-muted-foreground">
        The empty part at the bottom is where the phone's own buttons are.
      </Text>
    </View>
  );
}

export function HeaderDemo() {
  const [message, setMessage] = useState('Press a button.');

  const actions = (
    <>
      <IconButton
        accessibilityLabel="Search"
        icon={SearchIcon}
        onPress={() => setMessage('Search')}
        size="xs"
        variant="ghost"
      />
      <IconButton
        accessibilityLabel="Add"
        icon={PlusIcon}
        onPress={() => setMessage('Add')}
        size="xs"
        variant="primary"
      />
    </>
  );

  return (
    <View className="-mx-8 gap-6">
      <Header actions={actions} onBack={() => setMessage('Back')} />
      <Header actions={actions} onBack={() => setMessage('Back')} title="Calendar" />
      <Header
        backLabel="بازگشت"
        onBack={() => setMessage('Back')}
        title="A title that is too long to fit"
      />
      <Text className="px-8">{message}</Text>
    </View>
  );
}

export function RadialMenuDemo() {
  const [open, setOpen] = useState(true);
  const [small, setSmall] = useState(false);
  const [message, setMessage] = useState('Nothing chosen yet.');

  const items = [
    { label: 'Likes', icon: HeartIcon, tone: 'coral' as const },
    { label: 'Home', icon: HomeIcon, tone: 'carrot' as const },
    { label: 'Saved', icon: StarIcon, tone: 'sunglow' as const },
    { label: 'Chat', icon: ChatIcon, tone: 'meadow' as const },
    { label: 'Notifications', icon: BellIcon, tone: 'cobalt' as const },
  ].map((item) => ({ ...item, onPress: () => setMessage(`Chosen: ${item.label}`) }));

  return (
    <>
      <Text>{message}</Text>
      <RadialMenu items={items} onOpenChange={setOpen} open={open} />
      <Example title="Three buttons">
        <RadialMenu items={items.slice(0, 3)} onOpenChange={setSmall} open={small} />
      </Example>
    </>
  );
}

/** Fills the whole screen, because the menu moves the screen itself. */
export function SideMenuDemo() {
  const { rtl } = useDirection();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('Nothing chosen yet.');

  const items = TABS.map(({ icon, label }) => ({
    icon,
    label,
    onPress: () => setMessage(`Chosen: ${label}`),
  }));

  return (
    <Directed fill>
      <SideMenu
        footer={
          <Button className="mx-8" onPress={() => setOpen(false)}>
            Done
          </Button>
        }
        header={
          <View className="gap-6 ps-8">
            <Avatar alt="" fallback="🌻" shape="square" size="lg" tone="muted" />
            <Text className="text-2xl" variant="title">
              Shelly
            </Text>
          </View>
        }
        items={items}
        onOpenChange={setOpen}
        open={open}
        rtl={rtl}
      >
        <DemoScreen title="Side menu">
          <Text>{message}</Text>
          <Button onPress={() => setOpen(true)}>Open the menu</Button>
        </DemoScreen>
      </SideMenu>
    </Directed>
  );
}
