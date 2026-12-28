import { Children, type ReactNode } from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { CommentIcon, type IconProps, ShareIcon } from '@/components/ui/icons';
import { LikeButton } from '@/components/ui/like-button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

export type PostCardProps = Omit<ViewProps, 'children'> & {
  name: string;
  /** Under the name, such as the date. */
  detail?: string;
  /** At the end of the first line. */
  time?: string;
  /** Before the name, as decoration. An `Avatar` with `className="h-12 w-12"` fits. */
  avatar?: ReactNode;
  text?: string;
  /** Up to three pictures. The first one is the largest. */
  images?: ReactNode;
  /** Already formatted, e.g. "7 Comments". The buttons only show with a label. */
  commentsLabel?: string;
  onCommentsPress?: () => void;
  likesLabel?: string;
  liked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  shareLabel?: string;
  onSharePress?: () => void;
  /** Below a line at the bottom, usually a `CommentField`. */
  footer?: ReactNode;
};

/** Someone's message, with optional pictures, buttons and a place to answer. */
export function PostCard({
  avatar,
  className,
  commentsLabel,
  detail,
  footer,
  images,
  liked = false,
  likesLabel,
  name,
  onCommentsPress,
  onLikedChange,
  onSharePress,
  shareLabel,
  text,
  time,
  ...props
}: PostCardProps) {
  const hasActions = Boolean(commentsLabel || likesLabel || shareLabel);

  return (
    <View className={cn('rounded-card bg-card pt-6 shadow-card', className)} {...props}>
      <View className={cn('px-[19px]', !hasActions && 'pb-6')}>
        <View className="flex-row items-center gap-[15px]">
          {avatar ? <View aria-hidden>{avatar}</View> : null}
          <View className="flex-1 gap-0.5">
            <View className="flex-row items-center gap-3">
              <Text className="flex-1" numberOfLines={1} variant="label">
                {name}
              </Text>
              {time ? (
                <Text className="text-muted-foreground" variant="small">
                  {time}
                </Text>
              ) : null}
            </View>
            {detail ? (
              <Text className="text-muted-foreground" numberOfLines={1} variant="small">
                {detail}
              </Text>
            ) : null}
          </View>
        </View>

        {text ? (
          <Text className="mt-2.5 leading-[22px]" variant="small">
            {text}
          </Text>
        ) : null}
        <Pictures>{images}</Pictures>

        {hasActions ? (
          <View className="mt-4 min-h-14 flex-row items-center justify-between gap-2 border-border border-t-[0.5px]">
            {commentsLabel ? (
              <Action icon={CommentIcon} label={commentsLabel} onPress={onCommentsPress} />
            ) : null}
            {likesLabel ? (
              <LikeButton label={likesLabel} liked={liked} onLikedChange={onLikedChange} />
            ) : null}
            {shareLabel ? (
              <Action icon={ShareIcon} label={shareLabel} onPress={onSharePress} />
            ) : null}
          </View>
        ) : null}
      </View>
      {footer ? (
        <View className="border-border border-t-[0.5px] px-[19px] py-4">{footer}</View>
      ) : null}
    </View>
  );
}

function Pictures({ children }: { children: ReactNode }) {
  const [first, ...rest] = Children.toArray(children);
  if (!first) return null;

  return (
    <View
      className={cn('mt-3 flex-row gap-[13px]', rest.length > 0 ? 'h-[154px]' : 'aspect-[279/154]')}
    >
      <View className="flex-1 overflow-hidden rounded-lg bg-muted">{first}</View>
      {rest.length > 0 ? (
        <View className="flex-1 gap-3">
          {rest.slice(0, 2).map((picture, index) => (
            <View className="flex-1 overflow-hidden rounded-lg bg-muted" key={index}>
              {picture}
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

type ActionProps = {
  icon: (props: IconProps) => ReactNode;
  label: string;
  onPress?: () => void;
};

function Action({ icon: Icon, label, onPress }: ActionProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="flex-row items-center gap-2 active:opacity-70"
      hitSlop={{ top: 14, bottom: 14, left: 8, right: 8 }}
      onPress={onPress}
    >
      <Icon color="--color-muted-foreground" size={18} />
      <Text className="text-muted-foreground" variant="small">
        {label}
      </Text>
    </Pressable>
  );
}
