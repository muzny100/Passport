import { filterCountries, toDetails, toSummary } from './mappers';

const sriLanka = {
  alpha2Code: 'LK',
  alpha3Code: 'LKA',
  name: 'Sri Lanka',
  region: 'Asia',
  capital: 'Sri Jayawardenepura Kotte',
  currencies: [{ code: 'LKR', name: 'Sri Lankan rupee', symbol: 'Rs' }],
};
const antarctica = {
  alpha2Code: 'AQ',
  alpha3Code: 'ATA',
  name: 'Antarctica',
  region: 'Polar',
};

describe('country mappers', () => {
  it('uses the 3-letter code as the id and builds the flag URL', () => {
    expect(toSummary(sriLanka)).toMatchObject({
      code: 'LKA',
      flagUrl: 'https://flagcdn.com/w320/lk.png',
    });
  });

  it('copes with missing fields', () => {
    expect(toDetails(antarctica)).toMatchObject({
      capital: null,
      population: null,
      languages: [],
      currencies: [],
    });
  });

  it('formats currencies with their symbol', () => {
    expect(toDetails(sriLanka).currencies).toEqual(['Sri Lankan rupee (Rs)']);
  });

  it('searches names and capitals, ignoring case', () => {
    const all = [toSummary(sriLanka), toSummary(antarctica)];
    expect(filterCountries(all, ' kotte ').map((c) => c.code)).toEqual(['LKA']);
    expect(filterCountries(all, 'ANTA').map((c) => c.code)).toEqual(['ATA']);
    expect(filterCountries(all, 'zzz')).toEqual([]);
  });
});
