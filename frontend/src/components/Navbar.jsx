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
      <header className="sticky top-0 z-40 border-b border-[#EAE9E4] bg-[#FAF9F6]/90 backdrop-blur-md transition-colors dark:border-[#2B2C27] dark:bg-[#141513]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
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
              <span className="truncate font-serif text-[14px] font-medium text-[#1D1E1C] dark:text-[#F4F3EE] min-[375px]:text-[15px]">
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
                  `rounded-[10px] px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E7ECE2] text-[#1D1E1C] dark:bg-[#272D25] dark:text-[#F4F3EE]'
                      : 'text-[#5C5E58] hover:bg-[#FFFFFF]/80 hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:bg-[#1C1D1A] dark:hover:text-[#F4F3EE]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Search icon button */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'Close search' : 'Search stories'}
              aria-expanded={searchOpen}
              className="hidden h-9 w-9 items-center justify-center rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] text-[#777873] transition-colors hover:border-[#D5D4CD] hover:text-[#20211F] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#9D9E96] dark:hover:border-[#3A3C35] dark:hover:text-[#F2F1EC] sm:inline-flex"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            {/* Primary CTA */}
            <Link
              to="/share"
              className="inline-flex items-center justify-center rounded-[10px] bg-[#4E6249] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#3F503B] dark:bg-[#8FA888] dark:text-[#141513] dark:hover:bg-[#A3BA9C] sm:px-4 sm:text-sm"
            >
              <span className="hidden sm:inline">Share Your Problem</span>
              <span className="sm:hidden">Share</span>
            </Link>

            {/* Anonymous User Menu (desktop / tablet) */}
            <div className="relative hidden sm:block" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                aria-label="Anonymous session menu"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] py-1 pl-1.5 pr-2 text-xs font-medium text-[#20211F] transition-colors hover:border-[#D5D4CD] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:hover:border-[#3A3C35]"
              >
                <AnonymousAvatar alias={sessionAlias} size="sm" />
                <ChevronDown className="h-3.5 w-3.5 text-[#777873] dark:text-[#9D9E96]" />
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-2 shadow-elevated dark:border-[#2B2C27] dark:bg-[#1C1D1A]"
                >
                  <div className="rounded-xl bg-[#FAF9F6] px-3 py-2.5 dark:bg-[#141513]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#20211F] dark:text-[#F2F1EC]">
                        {sessionAlias}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#687B63] dark:text-[#82997B]">
                        <ShieldCheck className="h-3 w-3" />
                        Private
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#777873] dark:text-[#9D9E96]">
                      No account required. Your activity stays in this browser.
                    </p>
                  </div>

                  <div className="mt-1.5 space-y-0.5">
                    <Link
                      to="/explore?filter=saved"
                      role="menuitem"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:text-[#F2F1EC] dark:hover:bg-[#252622]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Bookmark className="h-4 w-4 text-[#777873] dark:text-[#9D9E96]" />
                        Saved Stories
                      </span>
                      <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
                        {bookmarkedIds.length}
                      </span>
                    </Link>

                    <Link
                      to="/explore?filter=mine"
                      role="menuitem"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:text-[#F2F1EC] dark:hover:bg-[#252622]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <PenLine className="h-4 w-4 text-[#777873] dark:text-[#9D9E96]" />
                        Your Shared Stories
                      </span>
                      <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
                        {localUserPostsCount}
                      </span>
                    </Link>
                  </div>

                  <div className="my-1.5 border-t border-[#EAE9E4] dark:border-[#2B2C27]" />

                  <div className="flex items-center justify-between px-2 py-1">
                    <span className="text-xs font-medium text-[#777873] dark:text-[#9D9E96]">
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
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#777873] transition-colors hover:bg-[#FAF9F6] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#252622] dark:hover:text-[#F2F1EC]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset local browser activity
                  </button>
                </div>
              )}
            </div>

            {/* Hamburger (mobile & tablet) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Expandable quick search bar */}
        {searchOpen && (
          <div className="border-t border-[#EAE9E4] bg-[#FAF9F6] px-4 py-3 dark:border-[#2B2C27] dark:bg-[#141513] sm:px-6 lg:px-8">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777873] dark:text-[#9D9E96]"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions, situations or topics..."
                  className="w-full rounded-xl border border-[#EAE9E4] bg-[#FFFFFF] py-2 pl-10 pr-4 text-sm text-[#20211F] placeholder-[#777873] focus:border-[#687B63] focus:outline-none dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:placeholder-[#9D9E96] dark:focus:border-[#82997B]"
                />
              </div>
              <button
                type="submit"
                className="rounded-[10px] bg-[#687B63] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#EAE9E4] bg-[#FAF9F6] px-4 py-4 dark:border-[#2B2C27] dark:bg-[#141513] lg:hidden">
            <form onSubmit={handleSearchSubmit} className="mb-3 flex items-center gap-2 sm:hidden">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777873]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stories..."
                  className="w-full rounded-xl border border-[#EAE9E4] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#20211F] placeholder-[#777873] focus:border-[#687B63] focus:outline-none dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC]"
                />
              </div>
              <button
                type="submit"
                className="rounded-[10px] bg-[#687B63] px-3 py-2 text-xs font-medium text-[#FFFFFF] dark:bg-[#82997B] dark:text-[#141513]"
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
                        ? 'bg-[#EEF1EA] text-[#20211F] dark:bg-[#242922] dark:text-[#F2F1EC]'
                        : 'text-[#777873] hover:bg-[#FFFFFF] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#1C1D1A] dark:hover:text-[#F2F1EC]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/explore?filter=saved"
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#777873] hover:bg-[#FFFFFF] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#1C1D1A] dark:hover:text-[#F2F1EC]"
              >
                <span>Saved Stories</span>
                <span className="text-xs">{bookmarkedIds.length}</span>
              </Link>
              <Link
                to="/explore?filter=mine"
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#777873] hover:bg-[#FFFFFF] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#1C1D1A] dark:hover:text-[#F2F1EC]"
              >
                <span>Your Shared Stories</span>
                <span className="text-xs">{localUserPostsCount}</span>
              </Link>
            </nav>

            <div className="mt-4 flex items-center justify-between border-t border-[#EAE9E4] pt-4 dark:border-[#2B2C27]">
              <div className="flex items-center gap-2.5">
                <AnonymousAvatar alias={sessionAlias} size="sm" />
                <div>
                  <p className="text-xs font-medium text-[#20211F] dark:text-[#F2F1EC]">
                    {sessionAlias}
                  </p>
                  <p className="text-[11px] text-[#777873] dark:text-[#9D9E96]">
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
