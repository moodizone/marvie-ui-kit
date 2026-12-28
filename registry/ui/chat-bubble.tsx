import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type ChatBubbleProps = Omit<ViewProps, 'children'> & {
  text?: string;
  time?: string;
  /** Your own messages are green and at the end of the row. */
  fromMe?: boolean;
  /** Above the text: a picture or a voice message. */
  children?: ReactNode;
};

export function ChatBubble({ children, className, fromMe, text, time, ...props }: ChatBubbleProps) {
  return (
    <View
      className={cn(
        'max-w-[80%] gap-1.5 rounded-tile px-4 py-3',
        fromMe ? 'self-end rounded-ee bg-primary' : 'self-start rounded-es bg-card shadow-card',
        className,
      )}
      {...props}
    >
      {children}
      {text ? (
        <Text className={cn('leading-[22px]', fromMe && 'text-primary-foreground')}>{text}</Text>
      ) : null}
      {time ? (
        <Text
          className={cn(
            'self-end',
            fromMe ? 'text-primary-foreground opacity-80' : 'text-muted-foreground',
          )}
          variant="caption"
        >
          {time}
        </Text>
      ) : null}
    </View>
  );
}
