import '../global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useUniwind } from 'uniwind';

import { DirectionProvider } from '@/components/demo-screen';

export default function RootLayout() {
  const { theme } = useUniwind();

  return (
    <GestureHandlerRootView>
      <SafeAreaProvider>
        <DirectionProvider>
          <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
          <Stack screenOptions={{ headerShown: false, animation: 'fade' }} />
        </DirectionProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
