export type Country =  {
  name: string;
  officialName: string;
  code: string;
  flag: string;
  capital: string;
  currency: string;
  languages: Languages[];
  region: string;
  population: number;
}

export type Languages = {
    langCode: string;
    langName: string;
}

export type FilterType = 'all' | 'name' | 'currency' | 'language' | 'capital';

 export type CountrySearchParams =
  { type: FilterType; value: string };