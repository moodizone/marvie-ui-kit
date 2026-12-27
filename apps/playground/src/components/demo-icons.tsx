import Svg, { Circle, Path } from 'react-native-svg';

/** Simple shapes for the examples. In your app, use any icon library. */
type DemoIconProps = { color?: string; size?: number };

function Shape({ color, d, size = 24 }: DemoIconProps & { d: string }) {
  return (
    <Svg height={size} viewBox="0 0 24 24" width={size}>
      <Path clipRule="evenodd" d={d} fill={color} fillRule="evenodd" />
    </Svg>
  );
}

const HEART = 'M12 21C5 16.5 3 13 3 9.5A4.7 4.7 0 0112 7.2 4.7 4.7 0 0121 9.5C21 13 19 16.5 12 21z';

export const HeartIcon = (props: DemoIconProps) => <Shape d={HEART} {...props} />;

const HOME = 'M3 10.5 12 3l9 7.5V19a2 2 0 01-2 2h-3.5v-5a3.5 3.5 0 00-7 0v5H5a2 2 0 01-2-2z';

export const HomeIcon = (props: DemoIconProps) => <Shape d={HOME} {...props} />;

const CHAT =
  'M6 3.5h12a3 3 0 013 3v8a3 3 0 01-3 3H8L3 21V6.5a3 3 0 013-3zM8 9.2a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zm4 0a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8zm4 0a1.4 1.4 0 100 2.8 1.4 1.4 0 000-2.8z';

export const ChatIcon = (props: DemoIconProps) => <Shape d={CHAT} {...props} />;

const BELL =
  'M12 2a6 6 0 016 6v4l2.5 4.5c-5 2-12 2-17 0L6 12V8a6 6 0 016-6zM9.5 19.7h5a2.5 2.5 0 01-5 0z';

export const BellIcon = (props: DemoIconProps) => <Shape d={BELL} {...props} />;

const STAR = 'M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7-5.9-3.3-5.9 3.3 1.3-6.7L2.5 9.5l6.6-.8z';

export const StarIcon = (props: DemoIconProps) => <Shape d={STAR} {...props} />;

export function MicIcon({ color, size = 24 }: DemoIconProps) {
  return (
    <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <Path d="M12 3a3.5 3.5 0 013.5 3.5v5a3.5 3.5 0 01-7 0v-5A3.5 3.5 0 0112 3z" fill={color} />
      <Path
        d="M5 11.5a7 7 0 0014 0M12 18.5V21M8.5 21h7"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function ClockIcon({ color, size = 24 }: DemoIconProps) {
  return (
    <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <Circle cx={12} cy={12} r={8} stroke={color} strokeWidth={3} />
      <Path d="M12 8v4l2.5 2" stroke={color} strokeLinecap="round" strokeWidth={2} />
    </Svg>
  );
}

const FLAME =
  'M12.5 2c.5 4 5.5 6 5.5 12a6 6 0 01-12 0c0-2.5 1.2-4 2.3-5.5.3 1.4.9 2 1.7 2.3C9.7 7.5 10.5 4.5 12.5 2z';

export const FlameIcon = (props: DemoIconProps) => <Shape d={FLAME} {...props} />;

const PIN =
  'M12 2.5a7 7 0 017 7c0 5-4.5 9-7 12-2.5-3-7-7-7-12a7 7 0 017-7zM12 7a2.5 2.5 0 100 5 2.5 2.5 0 000-5z';

export const PinIcon = (props: DemoIconProps) => <Shape d={PIN} {...props} />;

export function GiftIcon({ color, size = 24 }: DemoIconProps) {
  return (
    <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <Path
        d="M3.5 8.5h17v3.5h-17zM5 12v8.5h14V12M12 8.5v12M12 8.5C9 8.5 6.5 7 7.5 4.8 9 2.5 12 5 12 8.5zm0 0c3 0 5.5-1.5 4.5-3.7C15 2.5 12 5 12 8.5z"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={1.8}
      />
    </Svg>
  );
}

export function CutleryIcon({ color, size = 24 }: DemoIconProps) {
  return (
    <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <Path d="M10 3v18H8v-7H5C5 9 7 4 10 3z" fill={color} />
      <Path
        d="M16.5 21v-9M13.5 3.5V8a3 3 0 006 0V3.5M16.5 3.5V8"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={2}
      />
    </Svg>
  );
}

export function TruckIcon({ color, size = 24 }: DemoIconProps) {
  return (
    <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
      <Path
        d="M6 6h9v10H9.5M15 9h4l3 3.5V16h-1.5M2 9h5M1 12h5M5 16h.5"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.6}
      />
      <Circle cx={7.5} cy={17} r={2} stroke={color} strokeWidth={1.6} />
      <Circle cx={18.5} cy={17} r={2} stroke={color} strokeWidth={1.6} />
    </Svg>
  );
}
