import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { toDetails, toSummary } from './mappers';
import type { CountryDetails, CountryResponse, CountrySummary } from './types';

export const countriesApi = createApi({
  reducerPath: 'countriesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://countries.dev/', timeout: 30000 }),
  // Country data rarely changes, so keep it for an hour.
  keepUnusedDataFor: 60 * 60,
  endpoints: (build) => ({
    getCountries: build.query<CountrySummary[], void>({
      query: () => 'countries',
      transformResponse: (countries: CountryResponse[]) =>
        countries.map(toSummary).sort((a, b) => a.name.localeCompare(b.name)),
    }),
    getCountry: build.query<CountryDetails, string>({
      query: (code) => `alpha/${encodeURIComponent(code)}`,
      transformResponse: toDetails,
    }),
  }),
});

export const { useGetCountriesQuery, useGetCountryQuery } = countriesApi;
