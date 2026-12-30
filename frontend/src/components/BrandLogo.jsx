export default function BrandLogo({ compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#DDDCD4] bg-[#FFFFFF] text-[#4E6249] shadow-subtle dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:text-[#98B291]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Minimal speech bubble */}
          <path
            d="M4.5 11.5C4.5 7.63401 7.63401 4.5 11.5 4.5H12.5C16.366 4.5 19.5 7.63401 19.5 11.5C19.5 15.366 16.366 18.5 12.5 18.5H9.2L5.6 20.4C5.1 20.66 4.5 20.3 4.5 19.74V11.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Quiet conversation dots */}
          <circle cx="9.25" cy="11.5" r="1.1" fill="currentColor" />
          <circle cx="12" cy="11.5" r="1.1" fill="currentColor" />
          <circle cx="14.75" cy="11.5" r="1.1" fill="currentColor" />
        </svg>
      </span>
      {!compact && (
        <span className="font-serif text-[17px] font-medium tracking-[-0.01em] text-[#1D1E1C] dark:text-[#F4F3EE]">
          Advice From Strangers
        </span>
      )}
    </span>
  );
}
