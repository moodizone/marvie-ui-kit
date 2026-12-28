import { type ComponentRef, type ReactNode, type Ref, useState } from 'react';
import { Pressable, TextInput, type TextInputProps, View } from 'react-native';

import { EyeIcon, EyeOffIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type FieldProps = TextInputProps & {
  /** Names the field for screen readers, and is the placeholder unless you set another one. */
  label: string;
  /** Before the text, usually an `IconTile`. */
  startSlot?: ReactNode;
  /** After the text. Password fields show an eye button here by default. */
  endSlot?: ReactNode;
  /** Shown under the field and read by screen readers. */
  error?: string;
  /** For the text input. `className` is for the whole field. */
  inputClassName?: string;
  showPasswordLabel?: string;
  hidePasswordLabel?: string;
  /** The text input, so that form libraries can focus it. */
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

export function Field({
  className,
  editable = true,
  endSlot,
  error,
  hidePasswordLabel = 'Hide password',
  inputClassName,
  label,
  onBlur,
  onFocus,
  ref,
  secureTextEntry = false,
  showPasswordLabel = 'Show password',
  startSlot,
  ...props
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const Eye = revealed ? EyeIcon : EyeOffIcon;

  return (
    <View className={cn('flex-row gap-[18px]', !editable && 'opacity-50', className)}>
      {startSlot}
      <View className="flex-1">
        <View
          className={cn(
            'min-h-[54px] flex-row items-center border-input border-b-2',
            focused && 'border-ring',
            error && 'border-destructive',
          )}
        >
          <TextInput
            ref={ref}
            accessibilityHint={error}
            accessibilityLabel={label}
            className={cn(
              'min-h-12 flex-1 p-0 text-start font-sans text-foreground text-lg',
              // Android aligns `start` by the language of the text, not by the direction of the app.
              'android:rtl:text-right',
              inputClassName,
            )}
            editable={editable}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            placeholder={label}
            placeholderTextColorClassName="accent-muted-foreground"
            secureTextEntry={secureTextEntry && !revealed}
            {...props}
          />
          {endSlot ??
            (secureTextEntry ? (
              <Pressable
                accessibilityLabel={revealed ? hidePasswordLabel : showPasswordLabel}
                accessibilityRole="button"
                className="h-12 w-12 items-center justify-center active:opacity-60"
                disabled={!editable}
                onPress={() => setRevealed((value) => !value)}
              >
                <Eye color="--color-muted-foreground" />
              </Pressable>
            ) : null)}
        </View>
        {error ? (
          <Text
            accessibilityLiveRegion="polite"
            className="mt-1.5 text-destructive"
            variant="small"
          >
            {error}
          </Text>
        ) : null}
      </View>
    </View>
  );
}
