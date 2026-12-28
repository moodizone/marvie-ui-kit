import { useEffect, useEffectEvent } from 'react';
import { BackHandler, Platform } from 'react-native';

/**
 * Runs `onBack` instead of leaving the screen when Back is pressed on Android, while `enabled`.
 * Use it for anything that opens on top of a screen without being a `Modal`.
 */
export function useAndroidBack(enabled: boolean, onBack: () => void) {
  const handleBack = useEffectEvent(onBack);

  useEffect(() => {
    // iOS has no Back button, so nothing happens there. React Native Web logs an error instead.
    if (!enabled || Platform.OS === 'web') return;

    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      handleBack();
      return true;
    });
    return () => subscription.remove();
  }, [enabled]);
}
