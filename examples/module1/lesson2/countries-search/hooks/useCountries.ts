import { useState, useEffect, useRef } from 'react';
import type { Country, CountrySearchParams, Languages } from '../types/Country';

const BASE_URL = 'https://restcountries.com/v3.1';
const FIELDS = 'name,flags,capital,currencies,languages,cca2,cca3,population';

const buildUrl = (params: CountrySearchParams): string => {
  const base =
    params.type === 'all'
      ? `${BASE_URL}/all`
      : `${BASE_URL}/${params.type}/${params.value}`;
  return `${base}?fields=${FIELDS}`;
};

export const useCountries = (
  params: CountrySearchParams = { type: 'all', value: '' }
) => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      const controller = new AbortController();
      abortRef.current?.abort();
      abortRef.current = controller;

      const fetchCountries = async () => {
        setLoading(true);
        setError(null);

        try {
          const response = await fetch(buildUrl(params), {
            signal: controller.signal,
          });

          if (!response.ok) {
            console.log(response);
            if (response.status === 404) {
              throw new Error('Brak danych dla tego zapytania.');
            } else {
              throw new Error(`HTTP error! status: ${response.status}`);
            }
          }

          const data = await response.json();
          const array = Array.isArray(data) ? data : [data];

          const mapped = array.map((item: any): Country => {
            const currencyObj = Object.values(item.currencies ?? {})[0] as
              | { name?: string }
              | undefined;
            const languagesObj = item.languages ?? {};
            const languages: Languages[] = Object.entries(
              languagesObj as Record<string, string>
            ).map(([langCode, langName]) => ({
              langCode,
              langName,
            }));

            return {
              name: item.name?.common ?? 'Unknown',
              officialName: item.name?.official ?? 'Unknown',
              code: item.cca2 ?? 'XX',
              flag: item.flags?.svg ?? '',
              capital: item.capital?.[0] ?? '—',
              currency: currencyObj?.name ?? '—',
              languages,
              region: item.region ?? '—',
              population: item.population ?? '-',
            };
          });

          setCountries(mapped);
        } catch (err: any) {
          console.log(err);
          if (err.name === 'AbortError') return;
          setError(err.message || 'Błąd pobierania danych.');
          setCountries([]);
        } finally {
          setLoading(false);
        }
      };

      fetchCountries();
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      abortRef.current?.abort();
    };
  }, [params.type, params.value]);

  return { countries, loading, error };
};
