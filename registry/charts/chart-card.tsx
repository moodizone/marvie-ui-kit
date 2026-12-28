import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type ChartCardProps = ViewProps & {
  title?: string;
  /** What the colours mean: a `Legend`. */
  legend?: ReactNode;
  /** `side` puts a small chart, such as a ring, in front of the title and legend. */
  layout?: 'stacked' | 'side';
  /** Lets the chart run on to the sides and the bottom of the card. */
  bleed?: boolean;
};

export function ChartCard({
  bleed,
  children,
  className,
  layout = 'stacked',
  legend,
  title,
  ...props
}: ChartCardProps) {
  if (layout === 'side') {
    return (
      <Card className={cn('flex-row items-center gap-6 py-[31px]', className)} {...props}>
        {children}
        <View className="flex-1 gap-3.5">
          {title ? (
            <Text className="text-lg" variant="title">
              {title}
            </Text>
          ) : null}
          {legend}
        </View>
      </Card>
    );
  }

  return (
    <Card className={cn('p-0', className)} {...props}>
      {/* Its own view: the card's shadow would be cut off as well. */}
      <View className={cn('overflow-hidden rounded-card', bleed ? 'pt-6' : 'p-6')}>
        {title || legend ? (
          <View
            className={cn(
              'mb-5 flex-row flex-wrap items-center justify-between gap-x-4 gap-y-2',
              bleed && 'px-6',
            )}
          >
            {title ? (
              <Text className="text-lg" variant="title">
                {title}
              </Text>
            ) : null}
            {legend}
          </View>
        ) : null}
        {children}
      </View>
    </Card>
  );
}
