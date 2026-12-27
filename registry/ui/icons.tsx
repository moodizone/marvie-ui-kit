import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { type ThemeColor, useThemeColors } from '@/lib/use-theme-color';

/**
 * The few icons the kit's own components need. For everything else, use any icon library:
 * components that take an `icon` pass it `color` and `size`, which is what `lucide-react-native`
 * and `@expo/vector-icons` expect.
 */
export type IconProps = {
  color?: ThemeColor;
  size?: number;
};

type IconBaseProps = IconProps & {
  /** Flips the icon in right-to-left layouts. Only for icons that point somewhere. */
  directional?: boolean;
  children: (color: string) => ReactNode;
};

function Icon({ children, color = '--color-foreground', directional, size = 24 }: IconBaseProps) {
  const [resolved = 'transparent'] = useThemeColors([color]);

  return (
    // Decorative: the button or field around it carries the label.
    <View
      accessible={false}
      aria-hidden
      className={directional ? 'rtl:-scale-x-100' : undefined}
      pointerEvents="none"
    >
      <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={resolved}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children(resolved)}
      </Svg>
    </View>
  );
}

export function ArrowIcon({ to = 'end', ...props }: IconProps & { to?: 'start' | 'end' }) {
  return (
    <Icon directional {...props}>
      {() => (
        <Path
          d={to === 'end' ? 'M4 12h16m-4.5-4.5L20 12l-4.5 4.5' : 'M20 12H4m4.5-4.5L4 12l4.5 4.5'}
        />
      )}
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M7 9.5l5 5 5-5" />}</Icon>;
}

export function ChevronIcon({ to = 'end', ...props }: IconProps & { to?: 'start' | 'end' }) {
  return (
    <Icon directional {...props}>
      {() => <Path d={to === 'end' ? 'M9.5 6.5l5.5 5.5-5.5 5.5' : 'M14.5 6.5L9 12l5.5 5.5'} />}
    </Icon>
  );
}

export function EyeIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {() => (
        <>
          <Path d="M3 12c2.2-4 5.2-6 9-6s6.8 2 9 6c-2.2 4-5.2 6-9 6s-6.8-2-9-6z" />
          <Circle cx={12} cy={12} r={2.5} />
        </>
      )}
    </Icon>
  );
}

export function EyeOffIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {() => (
        <Path d="M4 9.500c2 3.2 4.7 4.8 8 4.800s6-1.6 8-4.800M6.2 12L4 14.300M17.8 12l2.2 2.300M9.8 14l-.8 3M14.2 14l.8 3" />
      )}
    </Icon>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {(color) => (
        <>
          <Path d="M8 11V8.500a4 4 0 018 0V11" />
          <Rect x={5} y={11} width={14} height={10} rx={2.5} fill={color} />
        </>
      )}
    </Icon>
  );
}

export function PlusIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M4 12h16M12 4v16" />}</Icon>;
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {() => (
        <>
          <Circle cx={11} cy={11} r={6.5} />
          <Path d="M16 16l4 4" />
        </>
      )}
    </Icon>
  );
}

export function SlidersIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {(color) => (
        <>
          <Path d="M5 4v2M5 13v7M12 4v7M12 18v2M19 4v4M19 15v5" />
          <Circle cx={5} cy={9.5} r={1.5} fill={color} />
          <Circle cx={12} cy={14.5} r={1.5} fill={color} />
          <Circle cx={19} cy={11.5} r={1.5} fill={color} />
        </>
      )}
    </Icon>
  );
}

export function UserIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {(color) => (
        <>
          <Circle cx={12} cy={8} r={3.5} fill={color} />
          <Path
            d="M5 18.500c0-2.5 3.1-4.5 7-4.500s7 2 7 4.500c0 1.7-3.5 1.5-7 1.500s-7 .2-7-1.500z"
            fill={color}
          />
        </>
      )}
    </Icon>
  );
}
