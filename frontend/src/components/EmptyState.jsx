import { Compass } from 'lucide-react';

export default function EmptyState({
  icon: Icon = Compass,
  title = 'Nothing here yet',
  description = 'Try adjusting your filters or explore another topic.',
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DDDCD4] bg-[#FFFFFF]/75 px-6 py-14 text-center dark:border-[#2F312B] dark:bg-[#1C1D1A]/75">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7ECE2] text-[#4E6249] dark:bg-[#272D25] dark:text-[#98B291]">
        <Icon className="h-5 w-5" strokeWidth={1.85} />
      </div>
      <h3 className="mt-4 font-serif text-xl font-medium text-[#1D1E1C] dark:text-[#F4F3EE]">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
