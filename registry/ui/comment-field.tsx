import type { ReactNode } from 'react';
import { Pressable, TextInput, type TextInputProps, View } from 'react-native';

import { PaperclipIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type CommentFieldProps = TextInputProps & {
  /** Names the field for screen readers, and is the placeholder unless you set another one. */
  label?: string;
  /** Before the field, as decoration. An `Avatar` with `size="sm"` fits. */
  avatar?: ReactNode;
  /** Shows the paperclip button. */
  onAttachPress?: () => void;
  attachLabel?: string;
  /** For the text input. `className` is for the whole row. */
  inputClassName?: string;
};

/** One line for an answer. Send it in `onSubmitEditing`, from the keyboard's own button. */
export function CommentField({
  attachLabel = 'Attach a file',
  avatar,
  className,
  inputClassName,
  label = 'Write a comment…',
  onAttachPress,
  ...props
}: CommentFieldProps) {
  return (
    <View className={cn('flex-row items-center gap-3', className)}>
      {avatar ? <View aria-hidden>{avatar}</View> : null}
      <View className="h-[42px] flex-1 flex-row items-center rounded-lg bg-inset ps-4">
        <TextInput
          accessibilityLabel={label}
          className={cn(
            'h-full min-w-0 flex-1 p-0 text-start font-sans text-foreground text-sm',
            // Android aligns `start` by the language of the text, not by the direction of the app.
            'android:rtl:text-right',
            inputClassName,
          )}
          placeholder={label}
          placeholderTextColorClassName="accent-muted-foreground"
          returnKeyType="send"
          {...props}
        />
        {onAttachPress ? (
          <Pressable
            accessibilityLabel={attachLabel}
            accessibilityRole="button"
            className="h-full w-11 items-center justify-center active:opacity-60"
            hitSlop={{ top: 4, bottom: 4 }}
            onPress={onAttachPress}
          >
            <PaperclipIcon color="--color-muted-foreground" size={18} />
          </Pressable>
        ) : (
          <View className="w-4" />
        )}
      </View>
    </View>
  );
}
