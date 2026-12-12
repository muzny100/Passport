import { getStateFromPath } from '@react-navigation/native';

import { linkingConfig, normalizeLink } from './linking';

jest.mock('expo-linking', () => ({
  getInitialURL: jest.fn(),
}));

describe('country deep link', () => {
  it('treats Expo Go links like app links', () => {
    expect(normalizeLink('exp://127.0.0.1:8081/--/country/LKA')).toBe('passport://country/LKA');
    expect(normalizeLink('passport://country/LKA')).toBe('passport://country/LKA');
  });

  it('opens the details screen above the country list', () => {
    const state = getStateFromPath('country/LKA', linkingConfig);
    const stack = state?.routes[0].state;

    expect(state?.routes[0].name).toBe('HomeTab');
    expect(stack?.routes.map((route) => route.name)).toEqual(['Countries', 'CountryDetails']);
    expect(stack?.routes[1].params).toEqual({ countryCode: 'LKA' });
  });
});
