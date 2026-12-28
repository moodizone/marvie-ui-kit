import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentType, ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

const iconTileVariants = cva('items-center justify-center', {
  variants: {
    size: {
      sm: 'h-6 w-6 rounded',
      default: 'h-12 w-[38px] rounded-lg',
      lg: 'h-[90px] w-[90px] rounded-tile',
    },
    tone: { coral: '', carrot: '', sunglow: '', meadow: '', cobalt: '', royal: '' },
    variant: { soft: '', solid: '' },
  },
  // Tailwind finds class names by reading this file, so each one is written out in full.
  compoundVariants: [
    { variant: 'soft', tone: 'coral', className: 'bg-coral-soft' },
    { variant: 'soft', tone: 'carrot', className: 'bg-carrot-soft' },
    { variant: 'soft', tone: 'sunglow', className: 'bg-sunglow-soft' },
    { variant: 'soft', tone: 'meadow', className: 'bg-meadow-soft' },
    { variant: 'soft', tone: 'cobalt', className: 'bg-cobalt-soft' },
    { variant: 'soft', tone: 'royal', className: 'bg-royal-soft' },
    { variant: 'solid', tone: 'coral', className: 'bg-coral-300' },
    { variant: 'solid', tone: 'carrot', className: 'bg-carrot-300' },
    { variant: 'solid', tone: 'sunglow', className: 'bg-sunglow-300' },
    { variant: 'solid', tone: 'meadow', className: 'bg-meadow-300' },
    { variant: 'solid', tone: 'cobalt', className: 'bg-cobalt-300' },
    { variant: 'solid', tone: 'royal', className: 'bg-royal-300' },
  ],
  defaultVariants: { size: 'default', tone: 'meadow', variant: 'soft' },
});

const ICON_SIZE = { sm: 14, default: 22, lg: 62 };

export type IconTileProps = ViewProps &
  VariantProps<typeof iconTileVariants> & {
    /** An icon component. It gets `color` and `size` props that match the tile. */
    icon?: ComponentType<{ color?: string; size?: number }>;
    /** Anything else, such as an emoji. */
    children?: ReactNode;
  };

export function IconTile({
  children,
  className,
  icon: Icon,
  size,
  tone,
  variant,
  ...props
}: IconTileProps) {
  const iconColor: ThemeColor = variant === 'solid' ? '#ffffff' : `--color-${tone ?? 'meadow'}-300`;
  const [color] = useThemeColors([iconColor]);

  return (
    <View className={cn(iconTileVariants({ size, tone, variant }), className)} {...props}>
      {Icon ? <Icon color={color} size={ICON_SIZE[size ?? 'default']} /> : children}
    </View>
  );
}
