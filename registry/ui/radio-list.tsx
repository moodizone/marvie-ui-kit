import type { ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { CheckIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type RadioListOption<Value extends string> = {
  value: Value;
  label: string;
  description?: string;
  /** Before the label, as decoration. */
  startSlot?: ReactNode;
};

export type RadioListProps<Value extends string> = Omit<ViewProps, 'children'> & {
  options: RadioListOption<Value>[];
  value?: Value;
  onValueChange: (value: Value) => void;
};

/** Choose one from a few. Fits in a `Sheet`. */
export function RadioList<Value extends string>({
  className,
  onValueChange,
  options,
  value,
  ...props
}: RadioListProps<Value>) {
  return (
    <View accessibilityRole="radiogroup" className={cn('gap-2', className)} {...props}>
      {options.map((option) => {
        const checked = option.value === value;
        return (
          <Pressable
            accessibilityLabel={[option.label, option.description].filter(Boolean).join(', ')}
            accessibilityRole="radio"
            accessibilityState={{ checked }}
            className={cn(
              'min-h-14 flex-row items-center gap-4 rounded-lg border-2 border-transparent bg-inset px-4 py-3 active:opacity-80',
              checked && 'border-primary',
            )}
            key={option.value}
            onPress={() => onValueChange(option.value)}
          >
            {option.startSlot ? <View aria-hidden>{option.startSlot}</View> : null}
            <View className="flex-1 gap-0.5">
              <Text variant={checked ? 'label' : 'body'}>{option.label}</Text>
              {option.description ? (
                <Text className="text-muted-foreground" variant="small">
                  {option.description}
                </Text>
              ) : null}
            </View>
            {checked ? <CheckIcon color="--color-primary" size={20} /> : null}
          </Pressable>
        );
      })}
    </View>
  );
}
