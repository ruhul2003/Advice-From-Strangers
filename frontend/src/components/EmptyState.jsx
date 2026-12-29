import { Compass } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Compass,
  title = 'Nothing here yet',
  description = 'Try adjusting your filters or explore another topic.',
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#EAE9E4] bg-[#FFFFFF]/60 px-6 py-14 text-center dark:border-[#2B2C27] dark:bg-[#1C1D1A]/60">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF1EA] text-[#687B63] dark:bg-[#242922] dark:text-[#82997B]">
        <Icon className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <h3 className="mt-4 font-serif text-xl font-medium text-[#20211F] dark:text-[#F2F1EC]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#777873] dark:text-[#9D9E96]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
