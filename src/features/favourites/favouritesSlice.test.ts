import { favouritesLoaded, favouritesReducer, favouriteToggled } from './favouritesSlice';

const country = (code: string, name: string) => ({
  code,
  name,
  region: 'Asia',
  capital: null,
  flagUrl: '',
  currencyCodes: [],
});
const japan = country('JPN', 'Japan');
const india = country('IND', 'India');

describe('favouritesSlice', () => {
  const empty = favouritesReducer(undefined, favouritesLoaded([]));

  it('adds favourites in name order', () => {
    const state = [japan, india].reduce((s, c) => favouritesReducer(s, favouriteToggled(c)), empty);
    expect(state.items.map((item) => item.code)).toEqual(['IND', 'JPN']);
  });

  it('removes a country that is toggled again', () => {
    const added = favouritesReducer(empty, favouriteToggled(japan));
    expect(favouritesReducer(added, favouriteToggled(japan)).items).toEqual([]);
  });

  it('restores saved favourites', () => {
    const state = favouritesReducer(undefined, favouritesLoaded([japan]));
    expect(state).toEqual({ items: [japan], loaded: true });
  });
});
