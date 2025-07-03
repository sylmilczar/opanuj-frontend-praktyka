import { useState, useEffect } from 'react';
import type { Character } from '../types/Character';

export const useCharacters = (name: string, gender: string) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!name && !gender) {
      setCharacters([]);
      return;
    }

    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character/?name=${name}&gender=${gender}`
        );

        const data = await response.json();

        if (!response.ok) {
          if (data?.error) {
            setError(data.error);
            setCharacters([]);
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        setCharacters(data.results || []);
      } catch (err) {
        setError('Error! Failed to fetch characters.');
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [name, gender]);

  return { characters, loading, error };
};
