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
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-[#687B63] dark:text-[#82997B]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] text-[#20211F] dark:text-[#F2F1EC] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2.5 text-base leading-relaxed text-[#777873] dark:text-[#9D9E96]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
