import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { CATEGORIES } from '../data/categories';

export default function Footer() {
  return (
    <footer className="border-t border-[#EAE9E4] bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#141513]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#777873] dark:text-[#9D9E96]">
              Sometimes, strangers give the best advice. A quiet space for honest questions,
              empathy, and thoughtful perspectives without profiles or popularity contests.
            </p>
            <p className="mt-4 rounded-xl border border-[#EAE9E4] bg-[#FFFFFF] px-3.5 py-2.5 text-xs leading-relaxed text-[#777873] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#9D9E96]">
              Demo transparency: Preloaded stories and stats are illustrative samples. Your own
              stories, advice, votes, and bookmarks are saved privately in your browser&apos;s
              local storage.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#20211F] dark:text-[#F2F1EC]">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/explore"
                    className="text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                  >
                    Explore Stories
                  </Link>
                </li>
                <li>
                  <Link
                    to="/share"
                    className="text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                  >
                    Share Your Problem
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                  >
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#20211F] dark:text-[#F2F1EC]">
                Topics
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/explore?category=${cat.id}`}
                      className="text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#20211F] dark:text-[#F2F1EC]">
                More Spaces
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.slice(4).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/explore?category=${cat.id}`}
                      className="text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#EAE9E4] pt-6 text-xs text-[#777873] dark:border-[#2B2C27] dark:text-[#9D9E96] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Advice From Strangers. Built for honest human conversation.</p>
          <p>100% Anonymous · No profiles · No follower counts</p>
        </div>
      </div>
    </footer>
  );
}
