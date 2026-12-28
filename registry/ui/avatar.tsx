import * as AvatarPrimitive from '@rn-primitives/avatar';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import type { ImageSourcePropType, ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { TONE_ON } from '@/lib/tones';
import { cn } from '@/lib/utils';

const avatarVariants = cva('items-center justify-center overflow-hidden', {
  variants: {
    size: {
      sm: 'h-[42px] w-[42px]',
      default: 'h-[60px] w-[60px]',
      lg: 'h-24 w-24',
    },
    shape: { circle: 'rounded-full', square: 'rounded-card' },
    tone: {
      coral: 'bg-coral-300',
      carrot: 'bg-carrot-300',
      sunglow: 'bg-sunglow-300',
      meadow: 'bg-meadow-300',
      cobalt: 'bg-cobalt-300',
      royal: 'bg-royal-300',
      muted: 'bg-muted',
    },
  },
  defaultVariants: { size: 'default', shape: 'circle', tone: 'meadow' },
});

export type AvatarProps = Omit<ViewProps, 'children'> &
  VariantProps<typeof avatarVariants> & {
    /** Who or what is shown, for screen readers. Use an empty string if the name is written next to it. */
    alt: string;
    source?: ImageSourcePropType;
    /** Shown when there is no image or it fails to load: initials, an emoji or an icon. */
    fallback?: ReactNode;
  };

export function Avatar({
  alt,
  className,
  fallback,
  shape,
  size,
  source,
  tone,
  ...props
}: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      accessibilityLabel={alt || undefined}
      accessibilityRole={alt ? 'image' : undefined}
      accessible={alt !== ''}
      alt={alt}
      aria-hidden={alt === ''}
      className={cn(avatarVariants({ shape, size, tone }), className)}
      {...props}
    >
      {source ? <AvatarPrimitive.Image className="h-full w-full" source={source} /> : null}
      <AvatarPrimitive.Fallback className="absolute inset-0 items-center justify-center">
        {typeof fallback === 'string' ? (
          <Text
            className={cn(
              'text-center',
              tone === 'muted' ? 'text-foreground' : TONE_ON[tone ?? 'meadow'],
              size === 'sm' ? 'text-base' : 'text-2xl',
            )}
          >
            {fallback}
          </Text>
        ) : (
          fallback
        )}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
