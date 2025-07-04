import { useMemo, useState } from 'react';
import { SearchInput } from '../components/SearchInput';
import { useCountries } from '../hooks/useCountries';
import CountriesList from '../components/CountriesList';
import type { CountrySearchParams } from '../types/Country';
import { SearchTypeSelect } from '../components/SearchTypeSelect';

const CountriesSearchContainer = () => {
  const [searchValue, setSearchValue] = useState('');
  const [searchTypeOption, setSearchTypeOption] = useState('name');
  const params = useMemo(() => {
    if (!searchValue) return { type: 'all', value: '' } as CountrySearchParams;
    return {
      type: searchTypeOption,
      value: searchValue,
    } as CountrySearchParams;
  }, [searchValue, searchTypeOption]);
  const { countries, loading, error } = useCountries(params);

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
      <div className="my-1">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <CountriesList countries={countries} />
        )}
      </div>
    </main>
  );
};

export default CountriesSearchContainer;
