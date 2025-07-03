import type { Character } from '../types/Character';

function CharacterCard({ character }: { character: Character }) {
  return (
    <div className="flex flex-col p-4 border rounded-lg">
      <h3 className="text-xl font-bold mb-1 text-gray-50">{character.name}</h3>

      <div className="flex items-center gap-4">
        <img
          src={character.image}
          alt={character.name}
          className="w-24 h-24 object-cover rounded-lg"
        />

        <div className="flex flex-col justify-center text-left">
          <p className="text-sm text-gray-50">Species: {character.species}</p>
          <p className="text-sm text-gray-50">Gender: {character.gender}</p>
          <p className="text-sm text-gray-50">Status: {character.status}</p>
        </div>
      </div>
    </div>
  );
}

export default CharacterCard;
