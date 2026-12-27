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

export function CheckIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M5 12.5l4.5 4.5L19 7.5" />}</Icon>;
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

export function CloseIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M6 6l12 12M18 6L6 18" />}</Icon>;
}

export function CommentIcon(props: IconProps) {
  return (
    <Icon directional {...props}>
      {(color) => (
        <Path
          clipRule="evenodd"
          d="M6 4h12a3 3 0 013 3v7a3 3 0 01-3 3H8l-5 4V7a3 3 0 013-3zM8 9.300a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.400zm4 0a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.400zm4 0a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.400z"
          fill={color}
          fillRule="evenodd"
          stroke="none"
        />
      )}
    </Icon>
  );
}

export function CropIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M6.5 2.5v15h15M2.5 6.5h15v15" />}</Icon>;
}

export function ExpandIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M6 18L18 6M12.5 5.500h6v6M11.5 18.500h-6v-6" />}</Icon>;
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

export function HeartIcon({ filled = true, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Icon {...props}>
      {(color) => (
        <Path
          d="M12 20C6 16 4 12.8 4 9.700a4.2 4.2 0 018-1.9 4.2 4.2 0 018 1.900C20 12.8 18 16 12 20z"
          fill={filled ? color : 'none'}
        />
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

export function PaperclipIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {() => <Path d="M18 7.500V16a6 6 0 01-12 0V6.5a4 4 0 018 0V15a2 2 0 01-4 0V8" />}
    </Icon>
  );
}

export function MinusIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M5 12h14" />}</Icon>;
}

export function PauseIcon(props: IconProps) {
  return <Icon {...props}>{() => <Path d="M9 7v10M15 7v10" strokeWidth={4} />}</Icon>;
}

/** Points the same way in every language, like the buttons on a player. */
export function PlayIcon(props: IconProps) {
  return <Icon {...props}>{(color) => <Path d="M8 6v12l9.5-6z" fill={color} />}</Icon>;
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

export function ShareIcon(props: IconProps) {
  return (
    <Icon directional {...props}>
      {(color) => (
        <>
          <Path d="M17 6L7 12l10 6" />
          <Circle cx={17.5} cy={5.5} fill={color} r={2} />
          <Circle cx={6.5} cy={12} fill={color} r={2} />
          <Circle cx={17.5} cy={18.5} fill={color} r={2} />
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

export function StarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {(color) => (
        <Path
          d="M12 4l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5-5-2.8-5 2.8 1.1-5.500L4 9.800l5.6-.7z"
          fill={color}
        />
      )}
    </Icon>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      {(color) => (
        <>
          <Path
            d="M9 10.500H7.500A2.5 2.5 0 005 13v5a2.5 2.5 0 002.5 2.5h9A2.5 2.5 0 0019 18v-5a2.5 2.5 0 00-2.5-2.5H15V14a3 3 0 01-6 0z"
            fill={color}
            stroke="none"
          />
          <Path d="M12 14V4M8.5 7L12 3.5 15.5 7" />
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
