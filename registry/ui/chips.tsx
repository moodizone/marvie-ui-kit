import { cva, type VariantProps } from 'class-variance-authority';
import { type ComponentRef, type ReactNode, useRef } from 'react';
import {
  I18nManager,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewProps,
  View,
} from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

const chipVariants = cva('items-center active:opacity-80', {
  variants: {
    variant: {
      default: 'min-h-[52px] min-w-[52px] flex-row justify-center gap-2.5 rounded-lg px-4',
      pill: 'min-h-[146px] w-[81px] rounded-full pt-[9px] shadow-card',
      tile: 'h-[57px] w-[59px] justify-center rounded-lg border-2 border-transparent',
    },
    selected: { true: '', false: '' },
    tone: { coral: '', carrot: '', sunglow: '', meadow: '', cobalt: '', royal: '', muted: '' },
  },
  compoundVariants: [
    { variant: 'default', selected: true, className: 'bg-primary' },
    { variant: 'default', selected: false, className: 'bg-muted' },
    { variant: 'pill', selected: true, className: 'bg-coral-300' },
    { variant: 'pill', selected: false, className: 'bg-card' },
    { variant: 'tile', tone: 'coral', className: 'bg-coral-soft' },
    { variant: 'tile', tone: 'carrot', className: 'bg-carrot-soft' },
    { variant: 'tile', tone: 'sunglow', className: 'bg-sunglow-soft' },
    { variant: 'tile', tone: 'meadow', className: 'bg-meadow-soft' },
    { variant: 'tile', tone: 'cobalt', className: 'bg-cobalt-soft' },
    { variant: 'tile', tone: 'royal', className: 'bg-royal-soft' },
    { variant: 'tile', tone: 'muted', className: 'bg-muted' },
    {
      variant: 'tile',
      selected: true,
      className: 'border-coral-300 bg-card shadow-[0px_1px_5px_0px_#ff656c]',
    },
  ],
});

export type ChipOption<Value extends string = string> = {
  value: Value;
  /** Always read by screen readers. The `tile` look does not show it. */
  label: string;
  /** An emoji or an icon. */
  icon?: ReactNode;
  /** Background of a `tile`. */
  tone?: NonNullable<VariantProps<typeof chipVariants>['tone']>;
};

export type ChipsProps<Value extends string = string> = Omit<ScrollViewProps, 'children'> & {
  /** What is being chosen, for screen readers. */
  accessibilityLabel: string;
  options: ChipOption<Value>[];
  value: Value;
  onValueChange: (value: Value) => void;
  /** `default`: icon and text in a row. `pill`: tall, icon on top. `tile`: icon only, coloured. */
  variant?: 'default' | 'pill' | 'tile';
};

function isRightToLeft(list: ComponentRef<typeof ScrollView>) {
  if (Platform.OS !== 'web') return I18nManager.isRTL;
  return getComputedStyle(list.getScrollableNode() as unknown as Element).direction === 'rtl';
}

/** Scrolls once, at the start, if the chosen option would be outside the screen. */
function useStartAtChosen() {
  const list = useRef<ComponentRef<typeof ScrollView>>(null);
  const sizes = useRef<{ list?: number; content?: number; chip?: { x: number; width: number } }>(
    {},
  );
  const done = useRef(false);

  const measure = (measured: typeof sizes.current) => {
    sizes.current = { ...sizes.current, ...measured };
    const { chip, content, list: width } = sizes.current;
    if (done.current || !list.current || !chip || !content || !width) return;
    done.current = true;

    const end = Math.max(content - width, 0);
    const rightToLeft = isRightToLeft(list.current);
    const start = rightToLeft ? end : 0;
    if (chip.x >= start && chip.x + chip.width <= start + width) return;
    const x = Math.min(Math.max(chip.x + chip.width / 2 - width / 2, 0), end);
    // In right-to-left pages, browsers count from the right edge, with negative numbers.
    const offset = Platform.OS === 'web' && rightToLeft ? x - end : x;
    list.current.scrollTo({ x: offset, animated: false });
  };

  return { list, measure };
}

/** One choice out of a few, in a row that scrolls sideways. */
export function Chips<Value extends string = string>({
  className,
  contentContainerClassName,
  onValueChange,
  options,
  value,
  variant = 'default',
  ...props
}: ChipsProps<Value>) {
  const { list, measure } = useStartAtChosen();

  return (
    <ScrollView
      accessibilityRole="radiogroup"
      className={cn('grow-0', className)}
      contentContainerClassName={cn(
        // Room for the shadow, which the scroll view would cut off.
        variant === 'default' && 'gap-2.5',
        variant === 'pill' && 'gap-5 py-4',
        variant === 'tile' && 'gap-3.5 py-2',
        contentContainerClassName,
      )}
      horizontal
      keyboardShouldPersistTaps="handled"
      onContentSizeChange={(content) => measure({ content })}
      onLayout={(event) => measure({ list: event.nativeEvent.layout.width })}
      ref={list}
      showsHorizontalScrollIndicator={false}
      {...props}
    >
      {options.map((option) => {
        const selected = option.value === value;

        return (
          <Pressable
            key={option.value}
            accessibilityLabel={option.label}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected }}
            className={cn(chipVariants({ variant, selected, tone: option.tone ?? 'muted' }))}
            onLayout={selected ? (event) => measure({ chip: event.nativeEvent.layout }) : undefined}
            onPress={() => {
              if (!selected) onValueChange(option.value);
            }}
          >
            {variant === 'pill' ? (
              <View
                className={cn(
                  'h-[66px] w-[66px] items-center justify-center rounded-full border border-border',
                  selected && 'border-white bg-white',
                )}
              >
                <ChipIcon className="text-lg">{option.icon}</ChipIcon>
              </View>
            ) : (
              <ChipIcon className={variant === 'tile' ? 'text-lg' : 'text-sm'}>
                {option.icon}
              </ChipIcon>
            )}
            {variant === 'tile' ? null : (
              <Text
                className={cn(
                  'text-center font-semibold text-muted-foreground',
                  variant === 'pill' ? 'mt-3.5 text-xs' : 'text-sm',
                  selected && (variant === 'pill' ? 'text-white' : 'text-primary-foreground'),
                )}
              >
                {option.label}
              </Text>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

function ChipIcon({ children, className }: { children?: ReactNode; className?: string }) {
  if (typeof children !== 'string') return children;
  return <Text className={className}>{children}</Text>;
}
