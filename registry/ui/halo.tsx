import { View, type ViewProps } from 'react-native';

import { cn } from '@/lib/utils';

export type HaloProps = ViewProps & {
  /** `white` is for coloured cards, `primary` for the plain background. */
  variant?: 'white' | 'primary';
  size?: 'default' | 'lg';
};

/** A circle with a see-through ring around it. Only the looks: put it inside something pressable. */
export function Halo({
  children,
  className,
  size = 'default',
  variant = 'white',
  ...props
}: HaloProps) {
  return (
    <View
      className={cn(
        'items-center justify-center rounded-full',
        size === 'lg' ? 'h-20 w-20' : 'h-[60px] w-[60px]',
        variant === 'white' ? 'bg-white/35' : 'bg-primary/35 dark:bg-secondary',
        className,
      )}
      {...props}
    >
      <View
        className={cn(
          'items-center justify-center rounded-full',
          size === 'lg' ? 'h-[68px] w-[68px]' : 'h-12 w-12',
          variant === 'white' ? 'bg-white' : 'bg-primary',
        )}
      >
        {children}
      </View>
    </View>
  );
}
