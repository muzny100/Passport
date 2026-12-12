import { getStateFromPath } from '@react-navigation/native';

import { linkingConfig } from './linking';

jest.mock('expo-linking', () => ({
  createURL: () => 'exp://test/--/',
  getInitialURL: jest.fn(),
}));

describe('country deep link', () => {
  it('opens the details screen above the country list', () => {
    const state = getStateFromPath('country/LKA', linkingConfig);
    const stack = state?.routes[0].state;

    expect(state?.routes[0].name).toBe('HomeTab');
    expect(stack?.routes.map((route) => route.name)).toEqual(['Countries', 'CountryDetails']);
    expect(stack?.routes[1].params).toEqual({ countryCode: 'LKA' });
  });
});
