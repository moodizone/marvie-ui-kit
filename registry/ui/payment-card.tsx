import { View, type ViewProps } from 'react-native';

import { Text } from '@/components/ui/text';
import { TONE_DEEP, TONE_SOLID, type Tone } from '@/lib/tones';
import { cn } from '@/lib/utils';

export type PaymentCardProps = Omit<ViewProps, 'children'> & {
  /** The name you gave the card. */
  name: string;
  holder: string;
  /** The last four digits. Do not store or show the rest. */
  last4: string;
  /** "08/29" */
  expires: string;
  tone?: Tone;
};

/** A picture of a bank card. */
export function PaymentCard({
  className,
  expires,
  holder,
  last4,
  name,
  tone = 'meadow',
  ...props
}: PaymentCardProps) {
  return (
    <View
      accessibilityLabel={`${name}, ${last4.split('').join(' ')}, ${expires}`}
      accessible
      className={cn(
        'aspect-[1.6] justify-between overflow-hidden rounded-card p-6 shadow-card',
        TONE_SOLID[tone],
        className,
      )}
      {...props}
    >
      <View
        className={cn(
          'absolute -end-12 -top-16 h-52 w-52 rounded-full opacity-60',
          TONE_DEEP[tone],
        )}
      />
      <View
        className={cn(
          'absolute -bottom-24 end-16 h-44 w-44 rounded-full opacity-60',
          TONE_DEEP[tone],
        )}
      />
      <View className="flex-row items-center justify-between">
        <Text className="text-white" variant="label">
          {name}
        </Text>
        <View className="h-7 w-10 rounded-md bg-white/40" />
      </View>
      {/* The invisible mark keeps the digits in order in right-to-left text. */}
      <Text className="text-white text-xl tracking-[2px]">{`\u200E•••• •••• •••• ${last4}`}</Text>
      <View className="flex-row justify-between gap-4">
        <Text className="shrink text-white" numberOfLines={1} variant="small">
          {holder}
        </Text>
        <Text className="text-white" variant="small">
          {expires}
        </Text>
      </View>
    </View>
  );
}
