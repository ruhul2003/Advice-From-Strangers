import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  Bookmark,
  PenLine,
  RotateCcw,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import AnonymousAvatar from './AnonymousAvatar';
import ThemeToggle from './ThemeToggle';
import ConfirmModal from './ConfirmModal';
import { useDiscussions } from '../context/DiscussionContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Categories', to: '/categories' },
  { label: 'How It Works', to: '/how-it-works' },
];

export default function Navbar() {
  const {
    sessionAlias,
    bookmarkedIds,
    localUserPostsCount,
    resetLocalData,
  } = useDiscussions();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const userMenuRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setUserMenuOpen(false);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore');
    setSearchQuery('');
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E2DCEB] bg-[#F7F5FA]/90 backdrop-blur-md transition-colors dark:border-[#382D44] dark:bg-[#18131E]/90">
        <div className="mx-auto flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-8 lg:px-14 xl:px-20">
          {/* Left: Brand */}
          <Link
            to="/"
            className="flex min-w-0 items-center rounded-lg focus-visible:outline-offset-4"
            aria-label="Advice From Strangers home"
          >
            <span className="hidden sm:inline-flex">
              <BrandLogo />
            </span>
            <span className="inline-flex min-w-0 items-center gap-2 sm:hidden">
              <BrandLogo compact />
              <span className="truncate font-serif text-[14px] font-semibold text-[#30263A] dark:text-[#F7F5FA] min-[375px]:text-[15px]">
                Advice From Strangers
              </span>
            </span>
          </Link>

          {/* Center: Desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-[10px] px-3.5 py-2 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]'
                      : 'text-[#5E516E] hover:bg-[#FFFFFF]/80 hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#221B2B] dark:hover:text-[#F7F5FA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'Close search' : 'Search stories'}
              aria-expanded={searchOpen}
              className="hidden h-9 w-9 items-center justify-center rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] text-[#5E516E] transition-colors hover:border-[#30263A] hover:text-[#30263A] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#C4B9D2] dark:hover:border-[#B5A3CC] dark:hover:text-[#F7F5FA] sm:inline-flex"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <Link
              to="/share"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#30263A] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA] sm:px-4 sm:text-sm"
            >
              <span className="hidden sm:inline">Share Your Problem</span>
              <span className="sm:hidden">Share</span>
            </Link>

            <div className="relative hidden sm:block" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                aria-label="Anonymous session menu"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] py-1 pl-1.5 pr-2 text-xs font-medium text-[#30263A] transition-colors hover:border-[#C5B9D4] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:hover:border-[#4F4060]"
              >
                <AnonymousAvatar alias={sessionAlias} size="sm" />
                <ChevronDown className="h-3.5 w-3.5 text-[#5E516E] dark:text-[#C4B9D2]" />
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-2 shadow-elevated dark:border-[#382D44] dark:bg-[#221B2B]"
                >
                  <div className="rounded-xl bg-[#F7F5FA] px-3 py-2.5 dark:bg-[#18131E]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                        {sessionAlias}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#30263A] dark:text-[#B5A3CC]">
                        <ShieldCheck className="h-3 w-3" />
                        Private
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#5E516E] dark:text-[#C4B9D2]">
                      No account required. Your activity stays in this browser.
                    </p>
                  </div>

                  <div className="mt-1.5 space-y-0.5">
                    <Link
                      to="/explore?filter=saved"
                      role="menuitem"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:text-[#F7F5FA] dark:hover:bg-[#30263A]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Bookmark className="h-4 w-4 text-[#5E516E] dark:text-[#C4B9D2]" />
                        Saved Stories
                      </span>
                      <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
                        {bookmarkedIds.length}
                      </span>
                    </Link>

                    <Link
                      to="/explore?filter=mine"
                      role="menuitem"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:text-[#F7F5FA] dark:hover:bg-[#30263A]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <PenLine className="h-4 w-4 text-[#5E516E] dark:text-[#C4B9D2]" />
                        Your Shared Stories
                      </span>
                      <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
                        {localUserPostsCount}
                      </span>
                    </Link>
                  </div>

                  <div className="my-1.5 border-t border-[#E2DCEB] dark:border-[#382D44]" />

                  <div className="flex items-center justify-between px-2 py-1">
                    <span className="text-xs font-medium text-[#5E516E] dark:text-[#C4B9D2]">
                      Appearance
                    </span>
                    <ThemeToggle showLabel />
                  </div>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setResetModalOpen(true);
                    }}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#5E516E] transition-colors hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset local browser activity
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] text-[#30263A] transition-colors hover:bg-[#F7F5FA] dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-[#E2DCEB] bg-[#F7F5FA] px-4 py-3 dark:border-[#382D44] dark:bg-[#18131E] sm:px-8 lg:px-14">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-2"
            >
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E516E] dark:text-[#C4B9D2]"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions, situations or topics..."
                  className="w-full rounded-xl border border-[#E2DCEB] bg-[#FFFFFF] py-2 pl-10 pr-4 text-sm text-[#30263A] placeholder-[#5E516E] focus:border-[#30263A] focus:outline-none dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2] dark:focus:border-[#B5A3CC]"
                />
              </div>
              <button
                type="submit"
                className="rounded-[10px] bg-[#30263A] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {mobileMenuOpen && (
          <div className="border-t border-[#E2DCEB] bg-[#F7F5FA] px-4 py-4 dark:border-[#382D44] dark:bg-[#18131E] lg:hidden">
            <form onSubmit={handleSearchSubmit} className="mb-3 flex items-center gap-2 sm:hidden">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E516E]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stories..."
                  className="w-full rounded-xl border border-[#E2DCEB] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#30263A] placeholder-[#5E516E] focus:border-[#30263A] focus:outline-none dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA]"
                />
              </div>
              <button
                type="submit"
                className="rounded-[10px] bg-[#30263A] px-3 py-2 text-xs font-semibold text-[#FFFFFF] dark:bg-[#B5A3CC] dark:text-[#18131E]"
              >
                Go
              </button>
            </form>

            <nav aria-label="Mobile navigation" className="space-y-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]'
                        : 'text-[#5E516E] hover:bg-[#FFFFFF] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#221B2B] dark:hover:text-[#F7F5FA]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/explore?filter=saved"
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#5E516E] hover:bg-[#FFFFFF] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#221B2B] dark:hover:text-[#F7F5FA]"
              >
                <span>Saved Stories</span>
                <span className="text-xs">{bookmarkedIds.length}</span>
              </Link>
              <Link
                to="/explore?filter=mine"
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#5E516E] hover:bg-[#FFFFFF] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#221B2B] dark:hover:text-[#F7F5FA]"
              >
                <span>Your Shared Stories</span>
                <span className="text-xs">{localUserPostsCount}</span>
              </Link>
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-[#E2DCEB] pt-4 dark:border-[#382D44]">
              <div className="flex items-center gap-2.5">
                <AnonymousAvatar alias={sessionAlias} size="sm" />
                <div>
                  <p className="text-xs font-medium text-[#30263A] dark:text-[#F7F5FA]">
                    {sessionAlias}
                  </p>
                  <p className="text-[11px] text-[#5E516E] dark:text-[#C4B9D2]">
                    Anonymous session
                  </p>
                </div>
              </div>
              <ThemeToggle showLabel />
            </div>
          </div>
        )}
      </header>

      <ConfirmModal
        isOpen={resetModalOpen}
        onClose={() => setResetModalOpen(false)}
        onConfirm={() => {
          resetLocalData();
          setResetModalOpen(false);
        }}
        title="Reset local browser activity?"
        description="This will remove any stories, replies, helpful votes, and bookmarks you created in this browser, restoring the original sample stories."
        confirmLabel="Reset Activity"
        tone="danger"
      />
    </>
  );
}
