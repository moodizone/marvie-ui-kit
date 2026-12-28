import { cva, type VariantProps } from 'class-variance-authority';
import { createContext, use } from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { cn } from '@/lib/utils';

const textVariants = cva('text-start font-sans text-foreground', {
  variants: {
    variant: {
      /** Screen titles. */
      display: 'font-bold text-display',
      /** The line under a screen title. */
      subtitle: 'text-2xl text-muted-foreground',
      /** Card and slide titles. */
      title: 'font-bold text-[22px]',
      body: 'text-base',
      label: 'font-bold text-base',
      small: 'text-sm',
      caption: 'text-xs',
    },
  },
  defaultVariants: { variant: 'body' },
});

/**
 * Class names for every `Text` below it. React Native text does not inherit styles from the views
 * around it, so a component that wants to colour the text inside it sets this instead.
 */
export const TextClassContext = createContext<string | undefined>(undefined);

export type TextProps = RNTextProps & VariantProps<typeof textVariants>;

export function Text({ className, variant, ...props }: TextProps) {
  const inherited = use(TextClassContext);
  const isHeading = variant === 'display' || variant === 'title';

  return (
    <RNText
      accessibilityRole={isHeading ? 'header' : undefined}
      className={cn(textVariants({ variant }), inherited, className)}
      {...props}
    />
  );
}
