/** The parts of the countries.dev response that the app uses. */
export type CountryResponse = {
  alpha2Code: string;
  alpha3Code: string;
  name: string;
  nativeName?: string;
  region: string;
  subregion?: string;
  capital?: string;
  population?: number;
  area?: number;
  languages?: { name: string }[];
  currencies?: { code: string; name: string; symbol?: string }[];
  timezones?: string[];
};

export type CountrySummary = {
  code: string;
  name: string;
  region: string;
  capital: string | null;
  flagUrl: string;
  currencyCodes: { code: string; name: string }[];
};

export type CountryDetails = CountrySummary & {
  nativeName: string | null;
  subregion: string | null;
  population: number | null;
  area: number | null;
  languages: string[];
  currencies: string[];
  timezones: string[];
};
