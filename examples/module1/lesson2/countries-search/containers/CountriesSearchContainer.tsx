import { useMemo, useState } from 'react';
import { SearchInput } from '../components/SearchInput';
import { useCountries } from '../hooks/useCountries';
import CountriesList from '../components/CountriesList';
import type { CountrySearchParams } from '../types/Country';
import { SearchTypeSelect } from '../components/SearchTypeSelect';
import { sortCountries } from '../utils/sortCountries';
import ascIcon from '../assets/icons/asc.png';
import dscIcon from '../assets/icons/dsc.png';
import sortIcon from '../assets/icons/sort.png';

const CountriesSearchContainer = () => {
  const [searchValue, setSearchValue] = useState('');
  const [searchTypeOption, setSearchTypeOption] = useState('name');
  const [sortOption, setSortOption] = useState<'asc' | 'dsc' | ''>('');

  const params = useMemo(() => {
    if (!searchValue) return { type: 'all', value: '' } as CountrySearchParams;
    return {
      type: searchTypeOption,
      value: searchValue,
    } as CountrySearchParams;
  }, [searchValue, searchTypeOption]);
  const { countries, loading, error } = useCountries(params);

  const sortedCountries = useMemo(
    () => sortCountries(countries, sortOption),
    [countries, sortOption]
  );
  const handleSortOptionChange = () => {
    setSortOption((prev) => {
      if (prev === '') return 'asc';
      if (prev === 'asc') return 'dsc';
      if (prev === 'dsc') return 'asc';
      return '';
    });
  };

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
        <button
          className="flex justify-center gap-2"
          onClick={handleSortOptionChange}
        >
          Sort by name{' '}
          {sortOption === 'asc' ? (
            <img
              className="h-6"
              src={ascIcon}
              alt="sort by asc"
              style={{ filter: 'invert(1) brightness(2)' }}
            />
          ) : sortOption === 'dsc' ? (
            <img
              className="h-6"
              src={dscIcon}
              alt="sort by dsc"
              style={{ filter: 'invert(1) brightness(2)' }}
            />
          ) : (
            <img
              className="h-6"
              src={sortIcon}
              alt="sort icon"
              style={{ filter: 'invert(1) brightness(2)' }}
            />
          )}
        </button>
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
