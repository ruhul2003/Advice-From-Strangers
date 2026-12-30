import { Compass } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Compass,
  title = 'Nothing here yet',
  description = 'Try adjusting your filters or explore another topic.',
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E2DCEB] bg-[#FFFFFF]/80 px-6 py-14 text-center dark:border-[#382D44] dark:bg-[#221B2B]/80">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
        <Icon className="h-5 w-5" strokeWidth={1.85} />
      </div>
      <h3 className="mt-4 font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
