import type { Character } from '../types/Character';

export const sortCharacters = (
  characters: Character[],
  sortOption: string
): Character[] => {
  if (!sortOption) return characters;

  const sorted = [...characters];

  if (sortOption === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === 'created') {
    sorted.sort(
      (a, b) => new Date(a.created).getTime() - new Date(b.created).getTime()
    );
  }

  return sorted;
};
