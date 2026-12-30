export function DiscussionCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="animate-pulse rounded-[14px] border border-[#E2DCEB] bg-[#FFFFFF] p-6 dark:border-[#382D44] dark:bg-[#221B2B]"
    >
      <div className="flex items-center justify-between">
        <div className="h-5 w-24 rounded-full bg-[#EAE5F0] dark:bg-[#30263A]" />
        <div className="h-6 w-6 rounded-lg bg-[#E2DCEB]/80 dark:bg-[#382D44]" />
      </div>
      <div className="mt-4 h-6 w-4/5 rounded-md bg-[#E2DCEB]/90 dark:bg-[#382D44]" />
      <div className="mt-3 space-y-2">
        <div className="h-4 w-full rounded bg-[#E2DCEB]/70 dark:bg-[#382D44]/80" />
        <div className="h-4 w-5/6 rounded bg-[#E2DCEB]/70 dark:bg-[#382D44]/80" />
      </div>
      <div className="mt-6 flex items-center justify-between border-t border-[#E2DCEB]/70 pt-4 dark:border-[#382D44]/70">
        <div className="h-3.5 w-32 rounded bg-[#E2DCEB]/80 dark:bg-[#382D44]" />
        <div className="h-3.5 w-24 rounded bg-[#E2DCEB]/80 dark:bg-[#382D44]" />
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
