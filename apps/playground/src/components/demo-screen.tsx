import { type Href, router } from 'expo-router';
import { createContext, type ReactNode, use, useState } from 'react';
import { I18nManager, Platform, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LayoutDirection, Uniwind, useUniwind } from 'uniwind';

import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/icon-button';
import { ArrowIcon, type IconProps } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';

const DirectionContext = createContext({ rtl: false, setRtl: (_rtl: boolean) => {} });

/** Remembers the chosen direction while you move between pages. */
export function DirectionProvider({ children }: { children: ReactNode }) {
  const [rtl, setRtl] = useState(I18nManager.isRTL);
  return <DirectionContext value={{ rtl, setRtl }}>{children}</DirectionContext>;
}

export const useDirection = () => use(DirectionContext);

/**
 * LayoutDirection drives the `rtl:` classes. On Android it does not mirror `ps-` or `ms-`, so the
 * view sets `direction` too. An app that is right-to-left as a whole needs neither.
 */
export function Directed({ children, fill }: { children: ReactNode; fill?: boolean }) {
  const { rtl } = useDirection();
  return (
    <LayoutDirection rtl={rtl}>
      <View
        // On web, `start` and `end` in styles follow this attribute instead.
        {...(Platform.OS === 'web' && { dir: rtl ? 'rtl' : 'ltr' })}
        style={{ direction: rtl ? 'rtl' : 'ltr', flex: fill ? 1 : undefined }}
      >
        {children}
      </View>
    </LayoutDirection>
  );
}

const BackArrow = (props: IconProps) => <ArrowIcon to="start" {...props} />;

export function DemoScreen({ children, title }: { children: ReactNode; title: string }) {
  const { theme } = useUniwind();
  const { rtl, setRtl } = useDirection();
  const isHome = title === 'Marvie';

  return (
    <View className="flex-1 bg-background bg-linear-to-br from-background to-background-end">
      <SafeAreaView style={{ flex: 1 }}>
        <Directed fill>
          <ScrollView
            automaticallyAdjustKeyboardInsets
            contentContainerClassName="w-full max-w-[440px] gap-7 self-center p-8"
            keyboardShouldPersistTaps="handled"
          >
            <View className="flex-row items-center gap-3">
              {isHome ? null : (
                <IconButton
                  accessibilityLabel="Back"
                  icon={BackArrow}
                  onPress={() => (router.canGoBack() ? router.back() : router.replace('/' as Href))}
                  size="sm"
                />
              )}
              <Button
                className="flex-1"
                onPress={() => Uniwind.setTheme(theme === 'dark' ? 'light' : 'dark')}
                size="sm"
                variant="secondary"
              >
                {theme === 'dark' ? 'Dark' : 'Light'}
              </Button>
              <Button className="flex-1" onPress={() => setRtl(!rtl)} size="sm" variant="secondary">
                {rtl ? 'RTL' : 'LTR'}
              </Button>
            </View>
            <Text variant="display">{title}</Text>
            {children}
          </ScrollView>
        </Directed>
      </SafeAreaView>
    </View>
  );
}

export function Example({ children, title }: { children: ReactNode; title: string }) {
  return (
    <View className="gap-3">
      <Text className="text-muted-foreground" variant="small">
        {title}
      </Text>
      {children}
    </View>
  );
}
