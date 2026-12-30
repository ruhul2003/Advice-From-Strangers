export function DiscussionCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-[14px] border border-[#DDDCD4] bg-[#FFFFFF] p-6 dark:border-[#2F312B] dark:bg-[#1C1D1A]"
    >
      <div className="flex items-center justify-between">
        <div className="h-5 w-24 rounded-full bg-[#E7ECE2] dark:bg-[#272D25]" />
        <div className="h-6 w-6 rounded-lg bg-[#DDDCD4]/80 dark:bg-[#2F312B]" />
      </div>
      <div className="mt-4 h-6 w-4/5 rounded-md bg-[#DDDCD4]/90 dark:bg-[#2F312B]" />
      <div className="mt-3 space-y-2">
        <div className="h-4 w-full rounded bg-[#DDDCD4]/70 dark:bg-[#2F312B]/80" />
        <div className="h-4 w-5/6 rounded bg-[#DDDCD4]/70 dark:bg-[#2F312B]/80" />
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#DDDCD4]/70 pt-4 dark:border-[#2F312B]/70">
        <div className="h-3.5 w-32 rounded bg-[#DDDCD4]/80 dark:bg-[#2F312B]" />
        <div className="h-3.5 w-24 rounded bg-[#DDDCD4]/80 dark:bg-[#2F312B]" />
      </div>
    </div>
  );
}

export default function LoadingSkeleton({ count = 4 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <DiscussionCardSkeleton key={index} />
      ))}
    </div>
  );
}
