type SearchInputProps = {
  searchValue: string;
  setSearchValue: (searchValue: string) => void;
};

export function SearchInput({ searchValue, setSearchValue }: SearchInputProps) {
  return (
    <div className="min-w-[300px]">
      <input
        className="border h-8 mt-1 w-full indent-2 rounded-md"
        type="text"
        placeholder="Wpisz..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
    </div>
  );
}
