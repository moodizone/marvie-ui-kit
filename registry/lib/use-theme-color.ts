import { Platform } from 'react-native';
import { useCSSVariable } from 'uniwind';

/** A theme variable such as `--color-chart-1`, or any plain colour such as `#3dd598`. */
export type ThemeColor = `--${string}` | (string & {});

/**
 * Turns theme variables into colours that SVG can draw, and updates them when the theme changes.
 *
 * On native there is no CSS, so the value has to be looked up. On web the browser resolves
 * `var()` itself, which also keeps server-rendered markup correct.
 */
export function useThemeColors(colors: ThemeColor[]): string[] {
  const names = colors.filter((color) => color.startsWith('--'));
  const values = useCSSVariable(names);

  return colors.map((color) => {
    if (!color.startsWith('--')) return color;
    if (Platform.OS === 'web') return `var(${color})`;
    return String(values[names.indexOf(color)] ?? 'transparent');
  });
}
