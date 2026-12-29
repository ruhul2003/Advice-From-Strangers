import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#687B63] dark:text-[#82997B]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-medium text-[#20211F] dark:text-[#F2F1EC] sm:text-4xl">
        This page seems to have wandered off.
      </h1>
      <p className="mt-3 max-w-md text-base text-[#777873] dark:text-[#9D9E96]">
        The story or page you&apos;re looking for isn&apos;t here. You can return home or
        explore open conversations.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-[10px] bg-[#687B63] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513]"
        >
          Back to Home
        </Link>
        <Link
          to="/explore"
          className="rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC]"
        >
          Explore Stories
        </Link>
      </div>
    </div>
  );
}
