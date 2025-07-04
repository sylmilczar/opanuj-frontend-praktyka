import type { Country } from '../types/Country';

export const sortCountries = (
  countries: Country[],
  sortOption: string
): Country[] => {
  if (!sortOption) return countries;

  const sorted = [...countries];

  if (sortOption === 'asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === 'dsc') {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  }

  return sorted;
};
