import type { CountryDetails, CountryResponse, CountrySummary } from './types';

export const toSummary = (country: CountryResponse): CountrySummary => ({
  code: country.alpha3Code,
  name: country.name,
  region: country.region,
  capital: country.capital || null,
  currencyCodes: (country.currencies ?? []).map(({ code, name }) => ({ code, name })),
  // Built from the 2-letter code so every flag comes from the same reliable host.
  flagUrl: `https://flagcdn.com/w320/${country.alpha2Code.toLowerCase()}.png`,
});

export const toDetails = (country: CountryResponse): CountryDetails => ({
  ...toSummary(country),
  nativeName: country.nativeName || null,
  subregion: country.subregion || null,
  population: country.population ?? null,
  area: country.area ?? null,
  languages: (country.languages ?? []).map((language) => language.name),
  currencies: (country.currencies ?? []).map((currency) =>
    currency.symbol ? `${currency.name} (${currency.symbol})` : currency.name,
  ),
  timezones: country.timezones ?? [],
});

/** Keeps countries whose name or capital contains the search text. */
export function filterCountries(countries: CountrySummary[], search: string): CountrySummary[] {
  const query = search.trim().toLowerCase();
  if (!query) {
    return countries;
  }
  return countries.filter(
    (country) =>
      country.name.toLowerCase().includes(query) || country.capital?.toLowerCase().includes(query),
  );
}
