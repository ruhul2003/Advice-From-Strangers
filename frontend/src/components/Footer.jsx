import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { CATEGORIES } from '../data/categories';

export default function Footer() {
  return (
    <footer className="border-t border-[#E2DCEB] bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#18131E]">
      <div className="mx-auto w-full px-4 py-12 sm:px-8 lg:px-14 lg:py-16 xl:px-20">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
              Sometimes, strangers give the best advice. A quiet space for honest questions,
              empathy, and thoughtful perspectives without profiles or popularity contests.
            </p>
            <p className="mt-4 rounded-xl border border-[#E2DCEB] bg-[#FFFFFF] px-3.5 py-2.5 text-xs leading-relaxed text-[#5E516E] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#C4B9D2]">
              Demo transparency: Preloaded stories and stats are illustrative samples. Your own
              stories, advice, votes, and bookmarks are saved privately in your browser&apos;s
              local storage.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#30263A] dark:text-[#F7F5FA]">
                Platform
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/explore"
                    className="text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]"
                  >
                    Explore Stories
                  </Link>
                </li>
                <li>
                  <Link
                    to="/share"
                    className="text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]"
                  >
                    Share Your Problem
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]"
                  >
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#30263A] dark:text-[#F7F5FA]">
                Topics
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.slice(0, 4).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/explore?category=${cat.id}`}
                      className="text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#30263A] dark:text-[#F7F5FA]">
                More Spaces
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {CATEGORIES.slice(4).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/explore?category=${cat.id}`}
                      className="text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#E2DCEB] pt-6 text-xs text-[#5E516E] dark:border-[#382D44] dark:text-[#C4B9D2] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Advice From Strangers. Built for honest human conversation.</p>
          <p>100% Anonymous · No profiles · No follower counts</p>
        </div>
      </div>
    </footer>
  );
}
