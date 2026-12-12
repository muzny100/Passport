import { darkModeSet, themeReducer } from './themeSlice';

describe('themeSlice', () => {
  it('starts in light mode', () => {
    expect(themeReducer(undefined, { type: 'init' }).dark).toBe(false);
  });

  it('switches dark mode on and off', () => {
    const dark = themeReducer(undefined, darkModeSet(true));
    expect(dark.dark).toBe(true);
    expect(themeReducer(dark, darkModeSet(false)).dark).toBe(false);
  });
});
