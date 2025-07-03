type SortSelectProps = {
  sortOption: string;
  setSortOption: (sortOption: string) => void;
};

export function SortSelect({ sortOption, setSortOption }: SortSelectProps) {
  return (
    <label className="flex flex-col">
      Sort by
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="border h-8 mt-1 rounded-md"
      >
        <option value="">Initial</option>
        <option value="name">Name</option>
        <option value="created">Created Date</option>
      </select>
    </label>
  );
}
