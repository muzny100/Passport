export const lightColors = {
  glass: 'rgba(255,255,255,0.68)',
  glassBorder: 'rgba(255,255,255,0.9)',
  wash: 'rgba(214,228,250,0.35)',
  onPhoto: '#FFFFFF',
  background: '#F6F7FB',
  surface: '#FFFFFF',
  text: '#141824',
  textMuted: '#5C6478',
  primary: '#2451D6',
  onPrimary: '#FFFFFF',
  border: '#D9DDE8',
  danger: '#C62828',
  dangerSoft: '#FDE7E7',
  success: '#1B7F4B',
};

export type ThemeColors = typeof lightColors;

export const darkColors: ThemeColors = {
  glass: 'rgba(22,28,48,0.66)',
  glassBorder: 'rgba(255,255,255,0.16)',
  wash: 'rgba(6,10,22,0.55)',
  onPhoto: '#FFFFFF',
  background: '#0E1220',
  surface: '#171D2F',
  text: '#F1F3FA',
  textMuted: '#A3ABC2',
  primary: '#8AA8FF',
  onPrimary: '#0B1020',
  border: '#2C344C',
  danger: '#FF8A80',
  dangerSoft: '#3A2029',
  success: '#66D19E',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 } as const;

export const radius = { md: 12, lg: 20 } as const;

export const typography = {
  hero: { fontSize: 38, fontWeight: '900', lineHeight: 44 },
  title: { fontSize: 28, fontWeight: '700' },
  heading: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  label: { fontSize: 14, fontWeight: '600' },
  caption: { fontSize: 13, fontWeight: '400' },
} as const;

/** Minimum touch target (48 dp) from the accessibility guidelines. */
export const MIN_TOUCH = 48;

/** Keeps forms and lists readable on tablets. */
export const MAX_CONTENT_WIDTH = 560;
