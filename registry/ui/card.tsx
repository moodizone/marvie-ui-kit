import { View, type ViewProps } from 'react-native';

import { cn } from '@/lib/utils';

/** The rounded surface that cards, charts and forms sit on. */
export function Card({ className, ...props }: ViewProps) {
  return <View className={cn('rounded-card bg-card p-6 shadow-card', className)} {...props} />;
}
