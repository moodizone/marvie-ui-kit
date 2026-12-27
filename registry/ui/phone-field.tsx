import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { Field, type FieldProps } from '@/components/ui/field';
import { ChevronDownIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';

export type PhoneFieldProps = Omit<FieldProps, 'startSlot' | 'secureTextEntry'> & {
  /** The dialling code, e.g. "+31". */
  countryCode: string;
  /** What the country button does, for screen readers. The code is read after it. */
  countryLabel?: string;
  /** Shown before the code: an emoji, or a flag image of 20 by 16. */
  flag?: ReactNode;
  /** Open your own country list here. Without it, the code is plain text. */
  onCountryPress?: () => void;
};

export function PhoneField({
  countryCode,
  countryLabel = 'Country code',
  flag,
  onCountryPress,
  ...props
}: PhoneFieldProps) {
  return (
    <Field
      autoComplete="tel"
      inputMode="tel"
      startSlot={
        <Pressable
          accessibilityLabel={`${countryLabel}, ${countryCode}`}
          accessibilityRole={onCountryPress ? 'button' : 'text'}
          className="h-12 flex-row items-center gap-2.5 rounded-lg bg-secondary px-4 active:opacity-80"
          disabled={!onCountryPress}
          onPress={onCountryPress}
        >
          {flag ? (
            <View className="min-h-4 min-w-5 items-center justify-center overflow-hidden rounded">
              {flag}
            </View>
          ) : null}
          {/* The invisible mark keeps the plus sign in front of the number in right-to-left text. */}
          <Text className="text-lg text-secondary-foreground">{`\u200E${countryCode}`}</Text>
          {onCountryPress ? (
            <ChevronDownIcon color="--color-secondary-foreground" size={20} />
          ) : null}
        </Pressable>
      }
      {...props}
    />
  );
}
