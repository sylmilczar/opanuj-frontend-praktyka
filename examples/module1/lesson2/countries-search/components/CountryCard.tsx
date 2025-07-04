import type { Country, Languages } from '../types/Country';

function CountryCard({ country }: { country: Country }) {
  const {
    code,
    flag,
    name,
    officialName,
    languages,
    capital,
    currency,
    population,
  } = country;
  const mappedLanguages = languages.map(
    (lang: Languages) => `${lang.langName} (${lang.langCode})`
  );

  return (
    <div className="flex flex-col p-4 border rounded-lg">
      <h3
        className="text-md font-bold mb-1 text-gray-50"
        data-testid="country-name"
      >
        {name}
      </h3>
      <i className="text-sm text-gray-50">
        [{code}] {officialName}
      </i>
      <div className="bg-gray-500 rounded-lg p-2 justify-center flex">
        <img
          src={flag}
          alt={`${name} flag`}
          className="rounded-lg h-40 w-auto object-contain"
        />
      </div>
      <div className="mt-2 flex items-center gap-4">
        <div className="flex flex-col justify-center text-left">
          <p className="text-sm text-gray-50">Capital: {capital}</p>
          <p className="text-sm text-gray-50">
            Language/s: {mappedLanguages.join(',')}
          </p>
          <p className="text-sm text-gray-50">Currency: {currency}</p>
          <p className="text-sm text-gray-50" data-testid="country-population">
            Population: {population.toLocaleString('pl-PL')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default CountryCard;
