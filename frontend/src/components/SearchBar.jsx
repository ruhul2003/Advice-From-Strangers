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
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E516E] dark:text-[#C4B9D2]"
        aria-hidden="true"
      />
      <input
        id={id}
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[#E2DCEB] bg-[#FFFFFF] py-2.5 pl-10 pr-9 text-sm text-[#30263A] placeholder-[#5E516E] transition-colors focus:border-[#30263A] focus:outline-none dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2] dark:focus:border-[#B5A3CC]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#5E516E] transition-colors hover:bg-[#EAE5F0] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
