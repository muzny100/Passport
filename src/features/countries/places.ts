import data from './places.json';

/** A well-known place in a country, with its photo from Wikipedia. */
export type Place = { name: string; url: string; page: string };

const places: Record<string, Place[]> = data;

export const getPlaces = (countryCode: string): Place[] => places[countryCode] ?? [];
