import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4E6249] dark:text-[#98B291]">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-medium text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-4xl">
        This page seems to have wandered off.
      </h1>
      <p className="mt-3 max-w-md text-base text-[#5C5E58] dark:text-[#B0B2A9]">
        The story or page you&apos;re looking for isn&apos;t here. You can return home or
        explore open conversations.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="rounded-[10px] bg-[#4E6249] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#3F503B] dark:bg-[#8FA888] dark:text-[#141513]"
        >
          Back to Home
        </Link>
        <Link
          to="/explore"
          className="rounded-[10px] border border-[#DDDCD4] bg-[#FFFFFF] px-5 py-2.5 text-sm font-semibold text-[#1D1E1C] transition-colors hover:bg-[#FAF9F6] dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:text-[#F4F3EE]"
        >
          Explore Stories
        </Link>
      </div>
    </div>
  );
}
