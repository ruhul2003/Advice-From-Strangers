import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search questions, situations or topics...',
  autoFocus = false,
  className = '',
  id = 'discussion-search',
}) {
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        {placeholder}
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5E58] dark:text-[#B0B2A9]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#DDDCD4] bg-[#FFFFFF] py-2.5 pl-10 pr-9 text-sm text-[#1D1E1C] placeholder-[#5C5E58] transition-colors focus:border-[#4E6249] focus:outline-none dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:text-[#F4F3EE] dark:placeholder-[#B0B2A9] dark:focus:border-[#8FA888]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#5C5E58] transition-colors hover:bg-[#E7ECE2] hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:bg-[#272D25] dark:hover:text-[#F4F3EE]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
