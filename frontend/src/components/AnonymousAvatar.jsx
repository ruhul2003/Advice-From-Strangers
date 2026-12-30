const AVATAR_TONES = [
  { bg: 'bg-[#EAE5F0] dark:bg-[#30263A]', text: 'text-[#30263A] dark:text-[#93B4DC]' },
  { bg: 'bg-[#F3EEE6] dark:bg-[#28221A]', text: 'text-[#7A5424] dark:text-[#B5A3CC]' },
  { bg: 'bg-[#EBF1F0] dark:bg-[#1B2626]', text: 'text-[#2B5454] dark:text-[#8FBABA]' },
  { bg: 'bg-[#EFEDF3] dark:bg-[#23202B]', text: 'text-[#4B3F6B] dark:text-[#B4A7D6]' },
];

export default function AnonymousAvatar({ alias = 'Anonymous', size = 'md' }) {
  const hash = Array.from(alias).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const tone = AVATAR_TONES[hash % AVATAR_TONES.length];

  const sizeClasses =
    size === 'sm'
      ? 'h-7 w-7 text-[11px]'
      : size === 'lg'
        ? 'h-10 w-10 text-sm'
        : 'h-8 w-8 text-xs';

  const digits = alias.match(/\d+/);
  const label = digits ? digits[0].slice(-2) : 'A';

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#E2DCEB] font-medium tracking-tight dark:border-[#382D44] ${tone.bg} ${tone.text} ${sizeClasses}`}
    >
      {digits ? `#${label}` : label}
    </span>
  );
}
