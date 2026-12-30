import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  ArrowUpRight,
  Info,
  RotateCcw,
  Plus,
} from 'lucide-react';
import { useDiscussions } from '../context/DiscussionContext';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import SearchBar from '../components/SearchBar';
import FilterTabs from '../components/FilterTabs';
import DiscussionCard from '../components/DiscussionCard';
import EmptyState from '../components/EmptyState';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { countTotalResponses } from '../utils/formatters';

const PAGE_SIZE = 5;

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { discussions, bookmarkedIds } = useDiscussions();

  const initialCategory = searchParams.get('category') || 'all';
  const initialFilter = searchParams.get('filter') || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeTab, setActiveTab] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setActiveTab(searchParams.get('filter') || 'all');
    setSearchQuery(searchParams.get('q') || '');
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(timer);
  }, [selectedCategory, activeTab]);

  const updateUrlParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'all') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ category: catId });
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ filter: tabId });
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ q: value.trim() ? value : '' });
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setActiveTab('all');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const d of discussions) {
      counts[d.category] = (counts[d.category] || 0) + 1;
    }
    return counts;
  }, [discussions]);

  const filterTabs = useMemo(() => {
    const base = [
      { id: 'all', label: 'All' },
      { id: 'trending', label: 'Trending' },
      { id: 'recent', label: 'Recent' },
      { id: 'most-discussed', label: 'Most Discussed' },
      { id: 'unanswered', label: 'Unanswered' },
    ];
    if (bookmarkedIds.length > 0 || activeTab === 'saved') {
      base.push({ id: 'saved', label: 'Saved', count: bookmarkedIds.length });
    }
    if (discussions.some((d) => d.isLocalUserPost) || activeTab === 'mine') {
      base.push({
        id: 'mine',
        label: 'Your Stories',
        count: discussions.filter((d) => d.isLocalUserPost).length,
      });
    }
    return base;
  }, [bookmarkedIds.length, activeTab, discussions]);

  const filteredDiscussions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = discussions.filter((disc) => {
      if (selectedCategory !== 'all' && disc.category !== selectedCategory) {
        return false;
      }

      if (activeTab === 'unanswered' && countTotalResponses(disc.responses) > 0) {
        return false;
      }

      if (activeTab === 'saved' && !bookmarkedIds.includes(disc.id)) {
        return false;
      }

      if (activeTab === 'mine' && !disc.isLocalUserPost) {
        return false;
      }

      if (query) {
        const catName = CATEGORY_MAP[disc.category]?.name?.toLowerCase() || '';
        const tagsMatch = (disc.tags || []).some((t) => t.toLowerCase().includes(query));
        const textMatch =
          disc.title.toLowerCase().includes(query) ||
          disc.description.toLowerCase().includes(query) ||
          catName.includes(query);
        return textMatch || tagsMatch;
      }

      return true;
    });

    const sorted = [...list];
    if (activeTab === 'trending') {
      sorted.sort((a, b) => {
        const scoreA = a.helpfulVotes * 2 + countTotalResponses(a.responses) * 3 + a.views * 0.1;
        const scoreB = b.helpfulVotes * 2 + countTotalResponses(b.responses) * 3 + b.views * 0.1;
        return scoreB - scoreA;
      });
    } else if (activeTab === 'most-discussed') {
      sorted.sort(
        (a, b) => countTotalResponses(b.responses) - countTotalResponses(a.responses)
      );
    } else {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return sorted;
  }, [discussions, selectedCategory, activeTab, searchQuery, bookmarkedIds]);

  const visibleDiscussions = filteredDiscussions.slice(0, visibleCount);
  const hasMore = visibleCount < filteredDiscussions.length;

  const sidebarTrending = useMemo(() => {
    return [...discussions]
      .sort((a, b) => b.helpfulVotes - a.helpfulVotes)
      .slice(0, 4);
  }, [discussions]);

  const hasActiveFilters =
    selectedCategory !== 'all' || activeTab !== 'all' || searchQuery.trim() !== '';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top section */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#DDDCD4] pb-8 dark:border-[#2F312B] sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-3xl font-medium tracking-[-0.015em] text-[#1D1E1C] dark:text-[#F4F3EE] sm:text-4xl">
            Explore Stories
          </h1>
          <p className="mt-2 text-base text-[#5C5E58] dark:text-[#B0B2A9]">
            Real situations. Different perspectives. Anonymous voices.
          </p>
        </div>

        <Link
          to="/share"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#4E6249] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] shadow-subtle transition-colors hover:bg-[#3F503B] dark:bg-[#8FA888] dark:text-[#141513] dark:hover:bg-[#A3BA9C]"
        >
          <Plus className="h-4 w-4" />
          <span>Ask a Question</span>
        </Link>
      </div>

      {/* Controls */}
      <div className="mt-7 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            className="flex-1"
          />

          <div className="relative sm:w-56">
            <label htmlFor="category-filter" className="sr-only">
              Filter by category
            </label>
            <SlidersHorizontal
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5E58] dark:text-[#B0B2A9]"
              aria-hidden="true"
            />
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-[#DDDCD4] bg-[#FFFFFF] py-2.5 pl-10 pr-8 text-sm text-[#1D1E1C] transition-colors focus:border-[#4E6249] focus:outline-none dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:text-[#F4F3EE] dark:focus:border-[#8FA888]"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({categoryCounts[cat.id] || 0})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterTabs
            tabs={filterTabs}
            activeTab={activeTab}
            onChange={handleTabChange}
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Main two-column layout */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Feed */}
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between text-xs text-[#777873] dark:text-[#9D9E96]">
            <span>
              Showing {visibleDiscussions.length} of {filteredDiscussions.length}{' '}
              {filteredDiscussions.length === 1 ? 'story' : 'stories'}
              {selectedCategory !== 'all' &&
                ` in ${CATEGORY_MAP[selectedCategory]?.name || selectedCategory}`}
            </span>
          </div>

          {isLoading ? (
            <LoadingSkeleton count={4} />
          ) : visibleDiscussions.length === 0 ? (
            <EmptyState
              title="No stories match your filters"
              description="Try broadening your search terms, switching categories, or sharing the first question on this topic."
              action={
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#20211F] transition-colors hover:bg-[#FAF9F6] dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC]"
                  >
                    Clear Filters
                  </button>
                  <Link
                    to="/share"
                    className="rounded-[10px] bg-[#687B63] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513]"
                  >
                    Share Your Problem
                  </Link>
                </div>
              }
            />
          ) : (
            <>
              <div className="space-y-4">
                {visibleDiscussions.map((discussion) => (
                  <DiscussionCard key={discussion.id} discussion={discussion} />
                ))}
              </div>

              {hasMore && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="rounded-[10px] border border-[#EAE9E4] bg-[#FFFFFF] px-6 py-2.5 text-sm font-medium text-[#20211F] transition-colors hover:border-[#687B63]/50 hover:bg-[#EEF1EA]/40 dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:hover:border-[#82997B]/50 dark:hover:bg-[#242922]/50"
                  >
                    Load More Stories ({filteredDiscussions.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Popular categories */}
          <div className="rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-5 dark:border-[#2B2C27] dark:bg-[#1C1D1A]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777873] dark:text-[#9D9E96]">
              Popular Categories
            </h2>
            <ul className="mt-3.5 space-y-1">
              {CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() =>
                        handleCategoryChange(isSelected ? 'all' : cat.id)
                      }
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                        isSelected
                          ? 'bg-[#EEF1EA] font-medium text-[#20211F] dark:bg-[#242922] dark:text-[#F2F1EC]'
                          : 'text-[#20211F]/80 hover:bg-[#FAF9F6] dark:text-[#F2F1EC]/80 dark:hover:bg-[#242521]'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
                        {categoryCounts[cat.id] || 0}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Trending discussions compact */}
          <div className="rounded-2xl border border-[#EAE9E4] bg-[#FFFFFF] p-5 dark:border-[#2B2C27] dark:bg-[#1C1D1A]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#777873] dark:text-[#9D9E96]">
              Resonating Most
            </h2>
            <ul className="mt-3.5 divide-y divide-[#EAE9E4]/70 dark:divide-[#2B2C27]/70">
              {sidebarTrending.map((item) => (
                <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                  <Link
                    to={`/discussion/${item.id}`}
                    className="group block"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#687B63] dark:text-[#82997B]">
                      {CATEGORY_MAP[item.category]?.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-[#20211F] transition-colors group-hover:text-[#687B63] dark:text-[#F2F1EC] dark:group-hover:text-[#82997B]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-[#777873] dark:text-[#9D9E96]">
                      <span>{countTotalResponses(item.responses)} responses</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community info card */}
          <div className="rounded-2xl border border-[#EAE9E4] bg-[#EEF1EA]/55 p-5 dark:border-[#2B2C27] dark:bg-[#242922]/45">
            <div className="flex items-center gap-2 text-[#556750] dark:text-[#9DB496]">
              <Info className="h-4 w-4 shrink-0" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.1em]">
                About This Space
              </h2>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#777873] dark:text-[#9D9E96]">
              Everyone here is anonymous. Offer the kind of perspective you would appreciate
              receiving yourself: honest, grounded, and kind.
            </p>
            <p className="mt-2.5 text-[11px] leading-relaxed text-[#777873]/90 dark:text-[#9D9E96]/90">
              Note: Initial stories are illustrative sample scenarios. Any stories, replies,
              votes, or bookmarks you add are stored locally in your browser.
            </p>
            <Link
              to="/how-it-works"
              className="mt-3 inline-block text-xs font-medium text-[#687B63] hover:underline dark:text-[#82997B]"
            >
              Read community guidelines →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
