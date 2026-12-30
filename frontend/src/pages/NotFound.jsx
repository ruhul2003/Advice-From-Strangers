import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#88769F] dark:text-[#B5A3CC]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-semibold text-[#30263A] dark:text-[#F7F5FA] sm:text-4xl">
        This page seems to have wandered off.
      </h1>
      <p className="mt-3 max-w-md text-base text-[#5E516E] dark:text-[#C4B9D2]">
        The story or page you&apos;re looking for isn&apos;t here. You can return home or
        explore open conversations.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-[10px] bg-[#30263A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
        >
          Back to Home
        </Link>
        <Link
          to="/explore"
          className="rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA]"
        >
          Explore Stories
        </Link>
      </div>
    </div>
  );
}
