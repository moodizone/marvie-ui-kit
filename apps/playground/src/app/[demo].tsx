import { useLocalSearchParams } from 'expo-router';

import { DemoScreen } from '@/components/demo-screen';
import { Text } from '@/components/ui/text';
import { demos } from '@/demos';

export default function DemoPage() {
  const { demo } = useLocalSearchParams<{ demo: string }>();
  const entry = demos[demo];

  if (!entry) {
    return (
      <DemoScreen title="Not found">
        <Text>There is no component called {demo}.</Text>
      </DemoScreen>
    );
  }

  const { Demo, title } = entry;
  return (
    <DemoScreen title={title}>
      <Demo />
    </DemoScreen>
  );
}
