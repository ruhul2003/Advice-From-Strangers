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
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777873] dark:text-[#9D9E96]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#EAE9E4] bg-[#FFFFFF] py-2.5 pl-10 pr-9 text-sm text-[#20211F] placeholder-[#777873] transition-colors focus:border-[#687B63] focus:outline-none dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:placeholder-[#9D9E96] dark:focus:border-[#82997B]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#777873] transition-colors hover:bg-[#EEF1EA] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#242922] dark:hover:text-[#F2F1EC]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
