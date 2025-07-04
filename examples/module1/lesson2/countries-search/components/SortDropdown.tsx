import { useState, useRef, useEffect } from 'react';
import ascIcon from '../assets/icons/asc.png';
import dscIcon from '../assets/icons/dsc.png';
import sortIcon from "../assets/icons/sort.png";

type SortOption = '' | 'name_asc' | 'name_dsc' | 'population_asc' | 'population_dsc';

const sortLabels: Record<SortOption, string> = {
  '': 'No sorting',
  name_asc: 'Name Ascending',
  name_dsc: 'Name Descending',
  population_asc: 'Population Ascending',
  population_dsc: 'Population Descending',
};

interface SortDropdownProps {
  sortOption: SortOption;
  setSortOption: (option: SortOption) => void;
}

export const SortDropdown = ({ sortOption, setSortOption }: SortDropdownProps) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const handleSortButtonClick = () => {
    setDropdownOpen(prev => !prev);
  };

  const handleSelectSort = (option: SortOption) => {
    setSortOption(option);
    setDropdownOpen(false);
  };

  const currentSortIcon = sortOption.endsWith('asc') ? ascIcon : sortOption.endsWith('dsc') ? dscIcon : sortIcon;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={handleSortButtonClick}
        className="flex items-center gap-2 rounded px-3 py-1"
      >
        Sort
        <img src={currentSortIcon} alt="sort icon" className="h-8" style={{ filter: 'invert(1) brightness(2)' }} />
      </button>

      {dropdownOpen && (
        <ul className="absolute right-0 mt-2 w-48 bg-gray-700 rounded z-10">
          {(['name_asc', 'name_dsc', 'population_asc', 'population_dsc'] as SortOption[]).map(
            option => (
              <li
                key={option}
                onClick={() => handleSelectSort(option)}
                className={`cursor-pointer px-4 py-2 hover:bg-gray-200 ${
                  option === sortOption ? 'font-semibold' : ''
                }`}
              >
                {sortLabels[option]}
              </li>
            )
          )}
        </ul>
      )}
    </div>
  );
};
