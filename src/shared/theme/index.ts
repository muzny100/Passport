import { colors, MAX_CONTENT_WIDTH, MIN_TOUCH, radius, spacing, typography } from './tokens';

const theme = { colors, spacing, radius, typography };

export type Theme = typeof theme;

/** Components read the theme through this hook, so it can become switchable later. */
export const useTheme = (): Theme => theme;

export { MAX_CONTENT_WIDTH, MIN_TOUCH };
