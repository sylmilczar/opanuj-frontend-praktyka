import { useMemo, useState } from 'react';
import CharacterList from '../components/CharacterList';
import SearchForm from '../components/SearchForm';
import SearchTitle from '../components/SearchTitle';
import { useCharacters } from '../hooks/useCharacters';
import { sortCharacters } from '../utils/sortCharacters';

function CharacterSearchContainer() {
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const { characters, loading, error } = useCharacters(name, gender);
  const [sortOption, setSortOption] = useState('');

  const sortedCharacters = useMemo(
    () => sortCharacters(characters, sortOption),
    [characters, sortOption]
  );

  return (
    <>
      <div className="pt-20" />
      <SearchTitle title="Wyszukiwarka postaci 'Rick and Morty'" />
      <div className="pt-8" />
      <SearchForm
        name={name}
        setName={setName}
        gender={gender}
        setGender={setGender}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />
      <div className="pt-12" />
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <CharacterList characters={sortedCharacters} />
      )}

      <div className="pt-16" />
    </>
  );
}

export default CharacterSearchContainer;
