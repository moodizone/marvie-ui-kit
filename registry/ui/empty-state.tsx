import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type EmptyStateProps = Omit<ViewProps, 'children'> & {
  title: string;
  description?: string;
  /** An emoji or a picture. */
  image?: ReactNode;
  /** What to do about it: a `Button`. */
  children?: ReactNode;
};

/** For a list with nothing in it. */
export function EmptyState({
  children,
  className,
  description,
  image,
  title,
  ...props
}: EmptyStateProps) {
  return (
    <View className={cn('items-center gap-2 px-6 py-10', className)} {...props}>
      {image ? (
        <View
          aria-hidden
          className="mb-3 h-[88px] w-[88px] items-center justify-center rounded-full bg-secondary"
        >
          {typeof image === 'string' ? <Text className="text-[40px]">{image}</Text> : image}
        </View>
      ) : null}
      <Text className="text-center text-lg" variant="title">
        {title}
      </Text>
      {description ? (
        <Text className="max-w-[280px] text-center text-muted-foreground leading-[22px]">
          {description}
        </Text>
      ) : null}
      {children ? <View className="mt-4 self-stretch">{children}</View> : null}
    </View>
  );
}
