import { useSelector } from 'react-redux';

import {
  darkColors,
  lightColors,
  MAX_CONTENT_WIDTH,
  MIN_TOUCH,
  radius,
  spacing,
  typography,
} from './tokens';

const light = { dark: false, colors: lightColors, spacing, radius, typography };
const dark = { ...light, dark: true, colors: darkColors };

export type Theme = typeof light;

/** The current theme. Every component takes its colours from here. */
export const useTheme = (): Theme => {
  const isDark = useSelector((state: { theme: { dark: boolean } }) => state.theme.dark);
  return isDark ? dark : light;
};

export { MAX_CONTENT_WIDTH, MIN_TOUCH };
