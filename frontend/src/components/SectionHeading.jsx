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
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#4E6249] dark:text-[#98B291]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-base leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
