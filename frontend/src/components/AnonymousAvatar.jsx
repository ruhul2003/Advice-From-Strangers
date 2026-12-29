const AVATAR_TONES = [
  { bg: 'bg-[#EEF1EA] dark:bg-[#242922]', text: 'text-[#556750] dark:text-[#98AF91]' },
  { bg: 'bg-[#F2EFE9] dark:bg-[#282520]', text: 'text-[#6D6457] dark:text-[#B9B0A2]' },
  { bg: 'bg-[#ECEFF0] dark:bg-[#222628]', text: 'text-[#526066] dark:text-[#9AAAB0]' },
  { bg: 'bg-[#F4EEE8] dark:bg-[#2A241E]', text: 'text-[#7A614A] dark:text-[#C4A88E]' },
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
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-[#EAE9E4] font-medium tracking-tight dark:border-[#2B2C27] ${tone.bg} ${tone.text} ${sizeClasses}`}
    >
      {digits ? `#${label}` : label}
    </span>
  );
}
