import { getPlaces } from './places';

describe('getPlaces', () => {
  it('returns two photos of well-known places', () => {
    const places = getPlaces('LKA');
    expect(places).toHaveLength(2);
    expect(places[0].url).toMatch(/^https:\/\/(upload|thumb)\.wikimedia\.org\//);
  });

  it('returns nothing for an unknown country', () => {
    expect(getPlaces('XXX')).toEqual([]);
  });
});
