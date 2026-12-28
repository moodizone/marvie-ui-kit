import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentType } from 'react';
import { Pressable, type PressableProps } from 'react-native';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const iconButtonVariants = cva(
  'items-center justify-center rounded-lg active:opacity-80 disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary bg-linear-to-b from-primary-start to-primary-end shadow-button disabled:shadow-none',
        secondary: 'bg-secondary',
        ghost: 'bg-transparent',
      },
      size: {
        default: 'h-[58px] w-[58px]',
        sm: 'h-12 w-12',
        xs: 'h-[34px] w-[35px] rounded',
      },
    },
    defaultVariants: { variant: 'secondary', size: 'default' },
  },
);

const ICON_COLOR: Record<'primary' | 'secondary' | 'ghost', ThemeColor> = {
  primary: '--color-primary-foreground',
  secondary: '--color-secondary-foreground',
  ghost: '--color-muted-foreground',
};

export type IconButtonProps = Omit<PressableProps, 'children' | 'accessibilityLabel'> &
  VariantProps<typeof iconButtonVariants> & {
    /** Required: there is no text for a screen reader to read. */
    accessibilityLabel: string;
    /** An icon component. It gets `color` and `size` props that match the button. */
    icon: ComponentType<{ color?: string; size?: number }>;
    iconSize?: number;
  };

export function IconButton({
  className,
  icon: Icon,
  iconSize = 24,
  size,
  variant,
  ...props
}: IconButtonProps) {
  const [color] = useThemeColors([ICON_COLOR[variant ?? 'secondary']]);

  return (
    <Pressable
      accessibilityRole="button"
      className={cn(iconButtonVariants({ variant, size }), className)}
      // Keeps the touch area of the smallest size at 50.
      hitSlop={size === 'xs' ? 8 : undefined}
      {...props}
    >
      <Icon color={color} size={iconSize} />
    </Pressable>
  );
}
