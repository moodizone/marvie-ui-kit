import { Pressable, type PressableProps } from 'react-native';

import { Halo } from '@/components/ui/halo';
import { PlusIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type AddCardProps = Omit<PressableProps, 'children'> & {
  label: string;
};

/** An empty place in a grid of cards, for adding a new one. */
export function AddCard({ className, label, ...props }: AddCardProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className={cn(
        'min-h-[180px] items-center justify-center gap-4 rounded-card border border-primary border-dashed p-4 active:opacity-70 disabled:opacity-50 dark:border-secondary',
        className,
      )}
      {...props}
    >
      <Halo variant="primary">
        <PlusIcon color="--color-primary-foreground" />
      </Halo>
      <Text className="text-center font-semibold text-primary" variant="small">
        {label}
      </Text>
    </Pressable>
  );
}
