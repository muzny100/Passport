import type { CountrySummary } from '../countries/types';

export type Rates = Record<string, number>;

export type CurrencyOption = { code: string; name: string; countries: string[] };

/** One entry per currency that has a rate, listing the countries that use it. */
export function buildCurrencyOptions(countries: CountrySummary[], rates: Rates): CurrencyOption[] {
  const options = new Map<string, CurrencyOption>();
  for (const country of countries) {
    for (const { code, name } of country.currencyCodes) {
      if (!rates[code]) {
        continue;
      }
      const option = options.get(code) ?? { code, name, countries: [] };
      option.countries.push(country.name);
      options.set(code, option);
    }
  }
  return [...options.values()].sort((a, b) => a.code.localeCompare(b.code));
}

/** Finds currencies by country, currency name or code. Spaces are ignored: "srilanka" works. */
export function searchCurrencies(options: CurrencyOption[], search: string): CurrencyOption[] {
  const squash = (text: string) => text.toLowerCase().replace(/\s+/g, '');
  const query = squash(search);
  return options.filter((option) =>
    [option.code, option.name, ...option.countries].some((text) => squash(text).includes(query)),
  );
}

/** Converts using rates that share one base currency. */
export const convert = (amount: number, from: string, to: string, rates: Rates) =>
  (amount / rates[from]) * rates[to];

/** Reads typed text such as "1,500.50". Returns null when it is not a positive number. */
export function parseAmount(text: string): number | null {
  const cleaned = text.replace(/,/g, '').trim();
  return /^(\d+\.?\d*|\.\d+)$/.test(cleaned) ? Number(cleaned) : null;
}

/** Two decimal places, without showing a small non-zero value as 0.00. */
export function formatAmount(value: number): string {
  if (value > 0 && value < 0.005) {
    return 'less than 0.01';
  }
  return value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
