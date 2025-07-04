import { FILTER_FIELDS } from '../../container-components/utils/constants';

type SearchTypeSelectProps = {
  searchTypeOption: string;
  setSearchTypeOption: (searchTypeOption: string) => void;
};

export function SearchTypeSelect({
  searchTypeOption,
  setSearchTypeOption,
}: SearchTypeSelectProps) {
  return (
    <div className="min-w-[300px]">
      <label className="flex items-center gap-2">
        Wyszukaj:
        <select
          value={searchTypeOption}
          onChange={(e) => setSearchTypeOption(e.target.value)}
          className="border h-8 mt-1 w-full rounded-md"
        >
          {FILTER_FIELDS.map(({ value, name }) => (
            <option key={value} value={value}>
              {name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
