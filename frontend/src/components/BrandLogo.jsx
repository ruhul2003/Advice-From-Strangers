export default function BrandLogo({ compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#EAE9E4] bg-[#FFFFFF] text-[#687B63] shadow-subtle dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#82997B]">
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
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          {/* Small four-point spark */}
          <path
            d="M12 8.25L12.78 10.72L15.25 11.5L12.78 12.28L12 14.75L11.22 12.28L8.75 11.5L11.22 10.72L12 8.25Z"
            fill="currentColor"
          />
        </svg>
      </span>
      {!compact && (
        <span className="font-serif text-[17px] font-medium tracking-[-0.01em] text-[#20211F] dark:text-[#F2F1EC]">
          Advice From Strangers
        </span>
      )}
    </span>
  );
}
