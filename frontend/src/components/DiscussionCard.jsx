import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  Bookmark,
  MessageCircle,
  Heart,
  Share2,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { useDiscussions } from '../context/DiscussionContext';
import AnonymousAvatar from './AnonymousAvatar';
import { countTotalResponses, formatRelativeTime } from '../utils/formatters';

export default function DiscussionCard({ discussion }) {
  const {
    bookmarkedIds,
    votedDiscussionIds,
    toggleBookmark,
    toggleDiscussionHelpful,
  } = useDiscussions();

  const category = CATEGORY_MAP[discussion.category];
  const isBookmarked = bookmarkedIds.includes(discussion.id);
  const hasVoted = votedDiscussionIds.includes(discussion.id);
  const totalResponses = countTotalResponses(discussion.responses);

  const topResponse = useMemo(() => {
    if (!Array.isArray(discussion.responses) || discussion.responses.length === 0) {
      return null;
    }
    return [...discussion.responses].sort(
      (a, b) => (b.helpfulVotes || 0) - (a.helpfulVotes || 0)
    )[0];
  }, [discussion.responses]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/discussion/${discussion.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: discussion.title,
          text: discussion.excerpt,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Story link copied to clipboard');
    } catch {
      toast.error('Could not copy link automatically');
    }
  };

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="w-full rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] shadow-subtle transition-all duration-200 hover:border-[#C5B9D4] hover:shadow-elevated dark:border-[#382D44] dark:bg-[#221B2B] dark:hover:border-[#4F4060]"
    >
      {/* Post Header (Facebook-style author & topic row) */}
      <div className="flex items-start justify-between gap-3 px-5 pt-5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <AnonymousAvatar alias={discussion.authorAlias} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                {discussion.authorAlias}
              </span>
              {discussion.isLocalUserPost && (
                <span className="rounded-full border border-[#E2DCEB] px-2 py-0.5 text-[11px] font-medium text-[#5E516E] dark:border-[#382D44] dark:text-[#C4B9D2]">
                  Your story · local
                </span>
              )}
              <Link
                to={`/explore?category=${discussion.category}`}
                className="inline-flex items-center rounded-full bg-[#EAE5F0] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-[#30263A] transition-colors hover:bg-[#DFD7EA] dark:bg-[#30263A] dark:text-[#B5A3CC] dark:hover:bg-[#3C3049]"
              >
                {category?.name || discussion.category}
              </Link>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#5E516E] dark:text-[#C4B9D2]">
              <span>{formatRelativeTime(discussion.createdAt)}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-[#88769F] dark:text-[#B5A3CC]" />
                Anonymous
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(discussion.id)}
          aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
          aria-pressed={isBookmarked}
          className={`shrink-0 rounded-xl p-2 transition-colors ${
            isBookmarked
              ? 'bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]'
              : 'text-[#5E516E] hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]'
          }`}
        >
          <Bookmark
            className="h-4 w-4"
            fill={isBookmarked ? 'currentColor' : 'none'}
            strokeWidth={1.85}
          />
        </button>
      </div>

      {/* Post Body */}
      <div className="px-5 pt-4 sm:px-6">
        <h3 className="font-serif text-[22px] font-semibold leading-snug tracking-[-0.01em] text-[#30263A] dark:text-[#F7F5FA] sm:text-2xl">
          <Link
            to={`/discussion/${discussion.id}`}
            className="transition-colors hover:text-[#88769F] dark:hover:text-[#B5A3CC]"
          >
            {discussion.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-base leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
          {discussion.excerpt}
        </p>

        {Array.isArray(discussion.tags) && discussion.tags.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {discussion.tags.map((tag) => (
              <Link
                key={tag}
                to={`/explore?q=${encodeURIComponent(tag)}`}
                className="rounded-md bg-[#F7F5FA] px-2 py-0.5 text-[11px] font-medium text-[#5E516E] transition-colors hover:bg-[#EAE5F0] hover:text-[#30263A] dark:bg-[#18131E] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Engagement Summary Row */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-5 pb-3 text-xs text-[#5E516E] dark:text-[#C4B9D2] sm:px-6">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EAE5F0] text-[#88769F] dark:bg-[#30263A] dark:text-[#B5A3CC]">
            <Heart className="h-3 w-3" fill="currentColor" />
          </span>
          <span>
            <strong className="font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              {discussion.helpfulVotes}
            </strong>{' '}
            relate
          </span>
        </span>

        <div className="flex items-center gap-3">
          <Link
            to={`/discussion/${discussion.id}`}
            className="hover:text-[#30263A] hover:underline dark:hover:text-[#F7F5FA]"
          >
            {totalResponses} {totalResponses === 1 ? 'perspective' : 'perspectives'}
          </Link>
          <span aria-hidden="true">·</span>
          <span>{discussion.views} views</span>
        </div>
      </div>

      {/* Facebook-style 3-Button Action Bar */}
      <div className="mx-5 grid grid-cols-3 gap-1 border-y border-[#E2DCEB] py-1.5 dark:border-[#382D44] sm:mx-6">
        <button
          type="button"
          onClick={() => toggleDiscussionHelpful(discussion.id)}
          aria-pressed={hasVoted}
          className={`flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold transition-colors sm:text-sm ${
            hasVoted
              ? 'bg-[#EAE5F0] text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]'
              : 'text-[#5E516E] hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A]/60 dark:hover:text-[#F7F5FA]'
          }`}
        >
          <Heart
            className="h-4 w-4"
            fill={hasVoted ? 'currentColor' : 'none'}
            strokeWidth={1.85}
          />
          <span>{hasVoted ? 'Relating' : 'Relate'}</span>
        </button>

        <Link
          to={`/discussion/${discussion.id}`}
          className="flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold text-[#5E516E] transition-colors hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A]/60 dark:hover:text-[#F7F5FA] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.85} />
          <span>Advise</span>
        </Link>

        <button
          type="button"
          onClick={handleShare}
          className="flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-semibold text-[#5E516E] transition-colors hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A]/60 dark:hover:text-[#F7F5FA] sm:text-sm"
        >
          <Share2 className="h-4 w-4" strokeWidth={1.85} />
          <span>Share</span>
        </button>
      </div>

      {/* Top Helpful Perspective Preview (Facebook comment preview) */}
      <div className="px-5 py-3.5 sm:px-6">
        {topResponse ? (
          <div>
            <div className="flex items-start gap-2.5">
              <AnonymousAvatar alias={topResponse.authorAlias} size="sm" />
              <div className="min-w-0 flex-1 rounded-2xl bg-[#F7F5FA] px-3.5 py-2.5 dark:bg-[#18131E]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                    {topResponse.authorAlias}
                  </span>
                  <span className="text-[11px] font-medium text-[#88769F] dark:text-[#B5A3CC]">
                    {topResponse.helpfulVotes} helpful
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#5E516E] dark:text-[#C4B9D2]">
                  {topResponse.text}
                </p>
              </div>
            </div>
            <div className="mt-2.5 flex justify-end">
              <Link
                to={`/discussion/${discussion.id}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#30263A] transition-colors hover:text-[#88769F] dark:text-[#B5A3CC] dark:hover:text-[#F7F5FA]"
              >
                <span>
                  {totalResponses > 1
                    ? `View all ${totalResponses} perspectives`
                    : 'Read full discussion'}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
              No perspectives yet—be the first stranger to respond.
            </span>
            <Link
              to={`/discussion/${discussion.id}`}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#30263A] transition-colors hover:text-[#88769F] dark:text-[#B5A3CC] dark:hover:text-[#F7F5FA]"
            >
              <span>Share advice</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </motion.article>
  );
}
