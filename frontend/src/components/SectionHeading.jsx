export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action = null,
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';

  return (
    <div
      className={`flex flex-col gap-4 ${
        align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between'
      }`}
    >
      <div className={alignClasses}>
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#88769F] dark:text-[#B5A3CC]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl font-semibold tracking-[-0.015em] text-[#30263A] dark:text-[#F7F5FA] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2] sm:text-[17px]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
