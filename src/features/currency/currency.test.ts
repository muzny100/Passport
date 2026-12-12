import {
  buildCurrencyOptions,
  convert,
  formatAmount,
  parseAmount,
  searchCurrencies,
} from './currency';

const country = (name: string, code: string, currency: string) => ({
  code: name,
  name,
  region: 'Asia',
  capital: null,
  flagUrl: '',
  currencyCodes: [{ code, name: currency }],
});

const rates = { USD: 1, LKR: 300, INR: 80 };
const options = buildCurrencyOptions(
  [
    country('Sri Lanka', 'LKR', 'Sri Lankan rupee'),
    country('India', 'INR', 'Indian rupee'),
    country('Nowhere', 'XXX', 'No rate'),
  ],
  rates,
);

describe('currency', () => {
  it('lists only currencies that have a rate', () => {
    expect(options.map((option) => option.code)).toEqual(['INR', 'LKR']);
  });

  it('finds a currency by country, ignoring spaces', () => {
    expect(searchCurrencies(options, 'srilanka').map((option) => option.code)).toEqual(['LKR']);
    expect(searchCurrencies(options, 'rupee')).toHaveLength(2);
  });

  it('converts between two non-base currencies', () => {
    expect(convert(160, 'INR', 'LKR', rates)).toBe(600);
  });

  it('accepts only valid amounts', () => {
    expect(parseAmount('1,500.50')).toBe(1500.5);
    expect(parseAmount('12a')).toBeNull();
    expect(parseAmount('')).toBeNull();
  });

  it('shows two decimal places', () => {
    expect(formatAmount(1234.5678)).toBe('1,234.57');
    expect(formatAmount(0.001)).toBe('less than 0.01');
  });
});
