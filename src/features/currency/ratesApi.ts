import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Rates } from './currency';

type RatesResponse = { rates: Rates; time_last_update_unix: number };

export const ratesApi = createApi({
  reducerPath: 'ratesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://open.er-api.com/v6/', timeout: 30000 }),
  // The free service publishes new rates once a day.
  keepUnusedDataFor: 60 * 60,
  endpoints: (build) => ({
    getRates: build.query<{ rates: Rates; updatedAt: number }, void>({
      query: () => 'latest/USD',
      transformResponse: (response: RatesResponse) => ({
        rates: response.rates,
        updatedAt: response.time_last_update_unix * 1000,
      }),
    }),
  }),
});

export const { useGetRatesQuery } = ratesApi;
