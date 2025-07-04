import type { Country } from '../types/Country';

type SortField = 'name' | 'population';
type SortOrder = 'asc' | 'dsc';

export const sortCountries = (
  countries: Country[],
  order: SortOrder,
  field: SortField,
): Country[] => {
  if (!field) return countries;

  const sorted = [...countries];

  if (field === 'name') {
    if (order === 'asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    }
  } else if (field === 'population') {
    if (order === 'asc') {
      sorted.sort((a, b) => a.population - b.population);
    } else {
      sorted.sort((a, b) => b.population - a.population);
    }
  }

  return sorted;
};
