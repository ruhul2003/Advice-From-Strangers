export function DiscussionCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-[14px] border border-[#EAE9E4] bg-[#FFFFFF] p-6 dark:border-[#2B2C27] dark:bg-[#1C1D1A]"
    >
      <div className="flex items-center justify-between">
        <div className="h-5 w-24 rounded-full bg-[#EEF1EA] dark:bg-[#242922]" />
        <div className="h-6 w-6 rounded-lg bg-[#EAE9E4]/70 dark:bg-[#2B2C27]" />
      </div>
      <div className="mt-4 h-6 w-4/5 rounded-md bg-[#EAE9E4]/80 dark:bg-[#2B2C27]" />
      <div className="mt-3 space-y-2">
        <div className="h-4 w-full rounded bg-[#EAE9E4]/60 dark:bg-[#2B2C27]/70" />
        <div className="h-4 w-5/6 rounded bg-[#EAE9E4]/60 dark:bg-[#2B2C27]/70" />
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#EAE9E4]/70 pt-4 dark:border-[#2B2C27]/70">
        <div className="h-3.5 w-32 rounded bg-[#EAE9E4]/70 dark:bg-[#2B2C27]" />
        <div className="h-3.5 w-24 rounded bg-[#EAE9E4]/70 dark:bg-[#2B2C27]" />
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
