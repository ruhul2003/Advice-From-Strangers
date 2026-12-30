const AVATAR_TONES = [
  { bg: 'bg-[#E7ECE2] dark:bg-[#272D25]', text: 'text-[#465941] dark:text-[#A5BF9E]' },
  { bg: 'bg-[#F0ECE4] dark:bg-[#2A2620]', text: 'text-[#5A5246] dark:text-[#C5BBA9]' },
  { bg: 'bg-[#E8ECEE] dark:bg-[#24282A]', text: 'text-[#445259] dark:text-[#A5B6BD]' },
  { bg: 'bg-[#F3ECE5] dark:bg-[#2C251F]', text: 'text-[#6B533D] dark:text-[#CEB399]' },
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
