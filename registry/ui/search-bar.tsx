import { TextInput, type TextInputProps, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { SearchIcon, SlidersIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

export type SearchBarProps = TextInputProps & {
  /** Names the field for screen readers, and is the placeholder unless you set another one. */
  label?: string;
  /** Shows the filter button. */
  onFilterPress?: () => void;
  filterLabel?: string;
  /** For the text input. `className` is for the whole bar. */
  inputClassName?: string;
};

export function SearchBar({
  className,
  filterLabel = 'Filters',
  inputClassName,
  label = 'Search',
  onFilterPress,
  ...props
}: SearchBarProps) {
  return (
    <View className={cn('flex-row items-center gap-[19px]', className)}>
      <View className="h-[60px] flex-1 flex-row items-center gap-2.5 rounded-lg bg-search ps-5 pe-4">
        <SearchIcon color="--color-muted-foreground" />
        <TextInput
          accessibilityLabel={label}
          className={cn(
            'h-full flex-1 p-0 text-start font-sans text-base text-foreground',
            // Android aligns `start` by the language of the text, not by the direction of the app.
            'android:rtl:text-right',
            inputClassName,
          )}
          clearButtonMode="while-editing"
          inputMode="search"
          placeholder={label}
          placeholderTextColorClassName="accent-muted-foreground"
          returnKeyType="search"
          {...props}
        />
      </View>
      {onFilterPress ? (
        <IconButton
          accessibilityLabel={filterLabel}
          className="h-[60px] w-[63px]"
          icon={SlidersIcon}
          onPress={onFilterPress}
          variant="primary"
        />
      ) : null}
    </View>
  );
}
