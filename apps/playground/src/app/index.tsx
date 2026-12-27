import { useState } from 'react';
import { I18nManager, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { LayoutDirection, Uniwind, useCSSVariable, useUniwind } from 'uniwind';

import { RingProgress } from '@/components/charts/ring-progress';
import { Button } from '@/components/ui/button';

function Arrow() {
  return (
    <View className="rtl:-scale-x-100">
      <Svg width={18} height={11} viewBox="0 0 18 11" fill="none">
        <Path
          d="M12.5 1L17 5.5M17 5.5L12.5 10M17 5.5H1"
          stroke="white"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

function Section({ rtl, title, label }: { rtl: boolean; title: string; label: string }) {
  return (
    // LayoutDirection drives the `rtl:` classes. On Android it does not mirror `ps-` or `ms-`, so the
    // view sets `direction` too. An app that is RTL as a whole needs neither.
    <LayoutDirection rtl={rtl}>
      <View className="gap-4" style={{ direction: rtl ? 'rtl' : 'ltr' }}>
        <Text className="text-start text-2xl text-muted-foreground">{title}</Text>
        <Button endIcon={<Arrow />}>{label}</Button>
        <View
          testID={rtl ? 'logical-rtl' : 'logical-ltr'}
          className="rounded-lg border-s-4 border-primary bg-card ps-10 pe-2 py-3 ms-6"
        >
          <Text className="text-start text-card-foreground">ps-10 ms-6 border-s-4</Text>
        </View>
      </View>
    </LayoutDirection>
  );
}

export default function Playground() {
  const { theme } = useUniwind();
  const [value, setValue] = useState(65);
  const track = useCSSVariable('--color-chart-track');

  return (
    <View className="flex-1 bg-background bg-linear-to-br from-background to-background-end">
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerClassName="gap-8 p-8 w-full max-w-[440px] self-center">
          <Text className="font-bold text-display text-foreground">Marvie</Text>

          <View className="flex-row gap-3">
            <Button
              className="flex-1"
              size="sm"
              variant="secondary"
              onPress={() => Uniwind.setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              Switch theme
            </Button>
            <Button
              className="flex-1"
              size="sm"
              variant="secondary"
              onPress={() => setValue((v) => (v >= 100 ? 0 : v + 35))}
            >
              Change value
            </Button>
          </View>

          <View className="flex-row items-center gap-6 rounded-card bg-card p-6">
            <RingProgress
              data={[
                { label: 'Steps', value },
                { label: 'Food', value: 50 },
                { label: 'Sleep', value: 33 },
              ]}
            />
            <RingProgress data={[{ label: 'Royal', value: 80, color: '--color-royal-300' }]}>
              <Text className="font-bold text-card-foreground text-lg">80%</Text>
            </RingProgress>
          </View>

          <Text testID="probe" className="text-muted-foreground text-sm">
            theme {theme} · track {String(track)} · device RTL {String(I18nManager.isRTL)}
          </Text>

          <Section rtl={false} title="Left to right" label="Sign in" />
          <Section rtl title="راست به چپ" label="ورود" />

          <Button variant="secondary">Create an account</Button>
          <Button variant="ghost">Forgot password?</Button>
          <Button disabled>Disabled</Button>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
