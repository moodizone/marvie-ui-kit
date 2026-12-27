import type { ComponentType, ReactNode } from 'react';
import { Pressable, type PressableProps, View } from 'react-native';

import { Badge } from '@/components/ui/badge';
import { Text } from '@/components/ui/text';
import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';
import { cn } from '@/lib/utils';

export type ContactRowProps = Omit<PressableProps, 'children'> & {
  name: string;
  /** The last message, or anything else about the person, such as a phone number. */
  message?: string;
  /** An icon component for messages that are not text, such as a microphone. */
  messageIcon?: ComponentType<{ color?: string; size?: number }>;
  /** When the message came, already formatted. */
  time?: string;
  /** Before the name, as decoration. An `Avatar` fits exactly. */
  avatar?: ReactNode;
  /** Makes the message stand out. A number is also shown as a count. */
  unread?: boolean | number;
  /** Shows two dots: the other person has seen your message. */
  seen?: boolean;
  /** A line under the row, starting below the name. */
  separator?: boolean;
  /** What screen readers say for `unread` and `seen`. */
  unreadLabel?: string;
  seenLabel?: string;
};

export function ContactRow({
  avatar,
  className,
  message,
  messageIcon: MessageIcon,
  name,
  onPress,
  seen = false,
  seenLabel = 'seen',
  separator = false,
  time,
  unread = false,
  unreadLabel = 'unread',
  ...props
}: ContactRowProps) {
  const count = typeof unread === 'number' ? unread : 0;
  const isUnread = unread === true || count > 0;
  const textColor = isUnread ? 'text-foreground' : 'text-muted-foreground';
  const iconColor: ThemeColor = isUnread ? '--color-foreground' : '--color-muted-foreground';
  const [color] = useThemeColors([iconColor]);

  return (
    <Pressable
      accessibilityLabel={[
        name,
        message,
        time,
        isUnread && (count > 0 ? `${count} ${unreadLabel}` : unreadLabel),
        seen && seenLabel,
      ]
        .filter(Boolean)
        .join(', ')}
      accessibilityRole={onPress ? 'button' : undefined}
      className={cn(
        'min-h-[76px] flex-row ps-7',
        onPress && 'active:opacity-70 disabled:opacity-50',
        className,
      )}
      onPress={onPress}
      {...props}
    >
      <View aria-hidden className="justify-center py-2 pe-4">
        {avatar}
      </View>
      <View className="flex-1 justify-center gap-1 py-2 pe-7">
        <View className="flex-row items-center gap-3">
          <Text className="flex-1" numberOfLines={1} variant="label">
            {name}
          </Text>
          {time ? (
            <Text className={textColor} variant="small">
              {time}
            </Text>
          ) : null}
        </View>
        <View className="min-h-5 flex-row items-center gap-2">
          {MessageIcon ? (
            <View className="h-[17px] w-[17px] items-center justify-center rounded-full bg-muted">
              <MessageIcon color={color} size={11} />
            </View>
          ) : null}
          <Text className={cn('flex-1', textColor)} numberOfLines={1} variant="small">
            {message}
          </Text>
          {count > 0 ? <Badge count={count} /> : null}
          {seen ? (
            <View className="flex-row gap-[5px]">
              <View className="h-[3px] w-[3px] rounded-full bg-primary" />
              <View className="h-[3px] w-[3px] rounded-full bg-primary" />
            </View>
          ) : null}
        </View>
        {separator ? (
          <View className="absolute start-0 end-0 bottom-0 h-[0.5px] bg-border" />
        ) : null}
      </View>
    </Pressable>
  );
}
