import { useId } from 'react';
import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

/** Pictures drawn for the examples. In your app, use `<Image className="h-full w-full" ... />`. */
const SCENES = {
  hills: {
    sky: ['#8fd3f4', '#e8f8ef'],
    sun: '#fff6d6',
    layers: [
      ['M0 250C70 190 130 215 190 235S280 240 320 200V440H0z', '#8bd8b0'],
      ['M0 300C80 240 150 290 215 300S290 290 320 270V440H0z', '#4fc38a'],
      ['M0 365C80 320 180 380 320 330V440H0z', '#2c8a62'],
    ],
  },
  canyon: {
    sky: ['#ffd08a', '#ff9f6b'],
    sun: '#fff1d0',
    layers: [
      ['M0 270L45 200h50l20 45 50-95h60l25 100 70-40V440H0z', '#e0694f'],
      ['M0 330l60-45 55 30 70-60 60 55 75-35V440H0z', '#b8433f'],
      ['M0 385l90-35 90 25 140-40V440H0z', '#6d2b3a'],
    ],
  },
  lake: {
    sky: ['#5b86e5', '#c5dbff'],
    sun: '#ffffff',
    layers: [
      ['M0 260L60 150l45 60 60-105 70 110 45-50 40 60V440H0z', '#4a5fa8'],
      ['M0 300q80-24 160 0t160 0V440H0z', '#3d8fd6'],
      ['M0 370c90-30 200 25 320-15V440H0z', '#1f4e79'],
    ],
  },
} as const;

export type SceneName = keyof typeof SCENES;

export function Scene({ name }: { name: SceneName }) {
  const id = useId();
  const { layers, sky, sun } = SCENES[name];

  return (
    <Svg height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 320 440" width="100%">
      <Defs>
        <LinearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <Stop offset="0" stopColor={sky[0]} />
          <Stop offset="1" stopColor={sky[1]} />
        </LinearGradient>
      </Defs>
      <Rect fill={`url(#${id})`} height={440} width={320} />
      <Circle cx={225} cy={130} fill={sun} r={30} />
      {layers.map(([d, fill]) => (
        <Path d={d} fill={fill} key={d} />
      ))}
    </Svg>
  );
}

/** A hooded sweater in any colour. */
export function Hoodie({ color, shade }: { color: string; shade: string }) {
  return (
    <Svg height="100%" viewBox="0 0 200 210" width="100%">
      <Path d="M62 52C40 58 30 72 24 98L6 176c-1 6 2 9 7 10l18 3c5 0 7-2 8-6l13-50z" fill={shade} />
      <Path
        d="M138 52c22 6 32 20 38 46l18 78c1 6-2 9-7 10l-18 3c-5 0-7-2-8-6l-13-50z"
        fill={shade}
      />
      <Path
        d="M66 50c10 10 58 10 68 0 12 4 18 12 18 26v116c0 6-4 9-10 9H58c-6 0-10-3-10-9V76c0-14 6-22 18-26z"
        fill={color}
      />
      <Path
        d="M100 8c26 0 40 16 40 40 0 14-18 26-40 26S60 62 60 48C60 24 74 8 100 8z"
        fill={color}
      />
      <Path
        d="M100 20c17 0 26 11 26 27 0 9-11 17-26 17s-26-8-26-17c0-16 9-27 26-27z"
        fill={shade}
      />
      <Path d="M72 132h56l12 34v8H60v-8z" fill={shade} opacity={0.6} />
      <Path d="M88 66v34M112 66v28" stroke="#ffffff" strokeLinecap="round" strokeWidth={3} />
      <Path d="M48 188h104v4c0 6-4 9-10 9H58c-6 0-10-3-10-9z" fill={shade} />
    </Svg>
  );
}

/** White streets on a see-through background, so the card's colour shows. */
export function StreetMap() {
  return (
    <Svg height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 271 156" width="100%">
      <G fill="none" opacity={0.55} stroke="#ffffff" strokeWidth={1}>
        <Path d="M0 18l60-18M0 36L96 6M0 54l110-34M0 72l118-38M14 0l34 74M36 0l30 66M58 0l28 58M80 0l22 48" />
        <Path d="M170 0l10 40M192 0l6 46M214 0l2 52M236 0l-2 56M258 0l-6 60M160 14l111 6M164 28l107 8M170 42l101 10" />
        <Path d="M0 112l70-6M0 128l84-10M0 144l96-14M20 156l-6-48M44 156l-8-52M68 156L56 104M92 156L76 104" />
        <Path d="M176 156l-18-46M198 156l-18-52M220 156l-16-56M242 156l-14-58M264 156l-14-60M160 112l111-22M168 128l103-20M174 144l97-20" />
      </G>
      <G fill="none" opacity={0.9} stroke="#ffffff" strokeLinecap="round">
        <Path d="M0 92C50 84 92 92 128 76S200 62 271 72" strokeWidth={4} />
        <Path d="M112 0c6 30 2 52 22 78s14 52 22 78" strokeWidth={3} />
        <Path d="M271 8C226 24 196 40 134 78S46 126 24 156" strokeWidth={2.5} />
      </G>
    </Svg>
  );
}
