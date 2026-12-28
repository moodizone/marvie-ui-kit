import { cva, type VariantProps } from 'class-variance-authority';
import { Children, type ReactNode } from 'react';
import { Pressable, type PressableProps, Text } from 'react-native';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'flex-row items-center justify-center gap-2 rounded-lg active:opacity-80 disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary bg-linear-to-b from-primary-start to-primary-end shadow-button disabled:shadow-none',
        secondary: 'bg-secondary',
        ghost: 'bg-transparent',
      },
      size: {
        default: 'min-h-[58px] px-6',
        sm: 'min-h-12 px-4',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  },
);

const buttonTextVariants = cva('text-center font-sans', {
  variants: {
    variant: {
      primary: 'font-bold text-primary-foreground',
      secondary: 'font-bold text-secondary-foreground',
      ghost: 'font-medium text-muted-foreground',
    },
    size: {
      default: 'text-base',
      sm: 'text-sm',
    },
  },
  defaultVariants: { variant: 'primary', size: 'default' },
});

export type ButtonProps = Omit<PressableProps, 'children'> &
  VariantProps<typeof buttonVariants> & {
    /** Plain text is styled as the label. Pass your own elements for anything else. */
    children?: ReactNode;
    /** Shown before the label: left in English, right in Persian or Arabic. */
    startIcon?: ReactNode;
    /** Shown after the label. */
    endIcon?: ReactNode;
    textClassName?: string;
  };

/** True for `Save` and for `Save {count}`, which React passes as an array. */
function isPlainText(children: ReactNode) {
  const parts = Children.toArray(children);
  return (
    parts.length > 0 && parts.every((part) => typeof part === 'string' || typeof part === 'number')
  );
}

export function Button({
  children,
  className,
  endIcon,
  size,
  startIcon,
  textClassName,
  variant,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {startIcon}
      {isPlainText(children) ? (
        <Text className={cn(buttonTextVariants({ variant, size }), textClassName)}>{children}</Text>
      ) : (
        children
      )}
      {endIcon}
    </Pressable>
  );
}
