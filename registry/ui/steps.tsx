import { View, type ViewProps } from 'react-native';

import { CheckIcon } from '@/components/ui/icons';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type StepsProps = Omit<ViewProps, 'children'> & {
  items: { title: string; description?: string }[];
  /** The step that was reached last. Later ones are grey. */
  current: number;
  /** Added for screen readers to the steps that are done. */
  doneLabel?: string;
};

/** Where something is in a process, such as a delivery. */
export function Steps({ className, current, doneLabel = 'done', items, ...props }: StepsProps) {
  return (
    <View className={className} {...props}>
      {items.map(({ description, title }, i) => {
        const done = i <= current;
        return (
          <View
            accessibilityLabel={[title, description, done && doneLabel].filter(Boolean).join(', ')}
            accessible
            className="flex-row gap-4"
            key={title}
          >
            <View className="items-center">
              <View
                className={cn(
                  'h-7 w-7 items-center justify-center rounded-full',
                  done ? 'bg-primary' : 'bg-chart-track',
                )}
              >
                {done ? <CheckIcon color="--color-primary-foreground" size={16} /> : null}
              </View>
              {i < items.length - 1 ? (
                <View
                  className={cn('w-0.5 flex-1', i < current ? 'bg-primary' : 'bg-chart-track')}
                />
              ) : null}
            </View>
            <View className={cn('flex-1 gap-0.5 pt-0.5', i < items.length - 1 && 'pb-6')}>
              <Text className={done ? undefined : 'text-muted-foreground'} variant="label">
                {title}
              </Text>
              {description ? (
                <Text className="text-muted-foreground" variant="small">
                  {description}
                </Text>
              ) : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}
