import { useMemo, useState } from 'react';
import { SearchInput } from '../components/SearchInput';
import { useCountries } from '../hooks/useCountries';
import CountriesList from '../components/CountriesList';
import type { CountrySearchParams } from '../types/Country';
import { SearchTypeSelect } from '../components/SearchTypeSelect';
import { sortCountries } from '../utils/sortCountries';
import { SortDropdown } from '../components/SortDropdown';

type SortOption = '' | 'name_asc' | 'name_dsc' | 'population_asc' | 'population_dsc';

const CountriesSearchContainer = () => {
  const [searchValue, setSearchValue] = useState('');
  const [searchTypeOption, setSearchTypeOption] = useState('name');
  const [sortOption, setSortOption] = useState<SortOption>('');

  const params = useMemo(() => {
    if (!searchValue) return { type: 'all', value: '' } as CountrySearchParams;
    return {
      type: searchTypeOption,
      value: searchValue,
    } as CountrySearchParams;
  }, [searchValue, searchTypeOption]);

  const { countries, loading, error } = useCountries(params);

  const sortedCountries = useMemo(() => {
    if (!sortOption) return countries;

    const [field, order] = sortOption.split('_');
    return sortCountries(countries, order as 'asc' | 'dsc', field as 'name' | 'population');
  }, [countries, sortOption]);

  return (
    <main className="mx-2 py-4">
      <form>
        <div className="flex my-1 justify-center gap-2">
          <SearchTypeSelect
            searchTypeOption={searchTypeOption}
            setSearchTypeOption={setSearchTypeOption}
          />
          <SearchInput
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />
        </div>
      </form>

      <div className="my-2 flex justify-end">
        <SortDropdown sortOption={sortOption} setSortOption={setSortOption} />
      </div>

      <div className="my-1">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <CountriesList countries={sortedCountries} />
        )}
      </div>
    </main>
  );
};

export default CountriesSearchContainer;
