import { useState } from 'react';
import { TextInput, type TextInputProps, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

/** Keeps the digits, and turns Persian and Arabic ones into 0-9. */
export function toDigits(text: string) {
  return text
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/\D/g, '');
}

export type OtpInputProps = Omit<TextInputProps, 'value' | 'onChangeText' | 'maxLength'> & {
  /** Digits entered so far. */
  value: string;
  onChangeText: (code: string) => void;
  /** Called once, when the last digit is entered. */
  onComplete?: (code: string) => void;
  length?: number;
  /** Marks the code as wrong and is read by screen readers. */
  error?: string;
  className?: string;
};

export function OtpInput({
  accessibilityLabel = 'Verification code',
  className,
  error,
  length = 4,
  onBlur,
  onChangeText,
  onComplete,
  onFocus,
  value,
  ...props
}: OtpInputProps) {
  const [focused, setFocused] = useState(false);

  const handleChange = (text: string) => {
    const code = toDigits(text).slice(0, length);
    if (code === value) return;
    onChangeText(code);
    if (code.length === length) onComplete?.(code);
  };

  return (
    <View className={cn('gap-2', className)}>
      {/* Codes are read left to right in every language. */}
      <View style={{ direction: 'ltr' }}>
        <View aria-hidden className="flex-row gap-6">
          {Array.from({ length }, (_, i) => (
            <View
              // By position: the cells never move.
              key={i}
              className={cn(
                'h-12 flex-1 items-center justify-center border-input border-b-2',
                focused && i === Math.min(value.length, length - 1) && 'border-ring',
                error && 'border-destructive',
              )}
            >
              <Text className="font-bold text-2xl">{value[i] ?? ''}</Text>
            </View>
          ))}
        </View>

        {/*
          One real input lies over the cells, so pasting and filling in from an SMS both work. Its own
          text is tiny, so that a tap always puts the cursor after the last digit, and too faint to
          see. It is not fully transparent because iOS ignores touches on invisible views.
        */}
        <TextInput
          accessibilityHint={error}
          accessibilityLabel={accessibilityLabel}
          autoComplete="one-time-code"
          caretHidden
          className="absolute inset-0 p-0 text-[1px] opacity-[0.02]"
          inputMode="numeric"
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          onChangeText={handleChange}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          value={value}
          {...props}
        />
      </View>

      {error ? (
        <Text accessibilityLiveRegion="polite" className="text-destructive" variant="small">
          {error}
        </Text>
      ) : null}
    </View>
  );
}
