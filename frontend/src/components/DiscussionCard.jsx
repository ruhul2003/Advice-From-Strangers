import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  MessageCircle,
  Heart,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import { useDiscussions } from '../context/DiscussionContext';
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

  return (
    <article className="group flex flex-col justify-between rounded-[14px] border border-[#EAE9E4] bg-[#FFFFFF] p-5 transition-all duration-200 hover:border-[#D4D3CC] hover:shadow-subtle dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:hover:border-[#3A3C35] sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/explore?category=${discussion.category}`}
              className="inline-flex items-center rounded-full bg-[#EEF1EA] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#566852] transition-colors hover:bg-[#E2E7DC] dark:bg-[#242922] dark:text-[#9DB496] dark:hover:bg-[#2D332B]"
            >
              {category?.name || discussion.category}
            </Link>
            {discussion.isLocalUserPost && (
              <span className="inline-flex items-center rounded-full border border-[#EAE9E4] px-2 py-0.5 text-[11px] font-medium text-[#777873] dark:border-[#2B2C27] dark:text-[#9D9E96]">
                Your story · local
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(discussion.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark story'}
            aria-pressed={isBookmarked}
            className={`rounded-lg p-1.5 transition-colors ${
              isBookmarked
                ? 'bg-[#EEF1EA] text-[#687B63] dark:bg-[#242922] dark:text-[#82997B]'
                : 'text-[#777873] hover:bg-[#FAF9F6] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#242521] dark:hover:text-[#F2F1EC]'
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isBookmarked ? 'currentColor' : 'none'}
              strokeWidth={1.75}
            />
          </button>
        </div>

        <h3 className="mt-3.5 font-serif text-xl font-medium leading-snug tracking-[-0.01em] text-[#20211F] dark:text-[#F2F1EC]">
          <Link
            to={`/discussion/${discussion.id}`}
            className="transition-colors hover:text-[#687B63] dark:hover:text-[#82997B]"
          >
            {discussion.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-relaxed text-[#777873] dark:text-[#9D9E96]">
          {discussion.excerpt}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE9E4]/80 pt-4 dark:border-[#2B2C27]/80">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#777873] dark:text-[#9D9E96]">
          <span className="font-medium text-[#20211F]/80 dark:text-[#F2F1EC]/85">
            {discussion.authorAlias}
          </span>
          <span aria-hidden="true">·</span>
          <span>{formatRelativeTime(discussion.createdAt)}</span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to={`/discussion/${discussion.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777873] transition-colors hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
            aria-label={`${totalResponses} responses`}
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>{totalResponses}</span>
          </Link>

          <button
            type="button"
            onClick={() => toggleDiscussionHelpful(discussion.id)}
            aria-pressed={hasVoted}
            aria-label={`Mark story helpful (${discussion.helpfulVotes} votes)`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
              hasVoted
                ? 'bg-[#EEF1EA] text-[#687B63] dark:bg-[#242922] dark:text-[#82997B]'
                : 'text-[#777873] hover:bg-[#FAF9F6] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:bg-[#242521] dark:hover:text-[#F2F1EC]'
            }`}
          >
            <Heart
              className="h-3.5 w-3.5"
              fill={hasVoted ? 'currentColor' : 'none'}
              strokeWidth={1.75}
            />
            <span>{discussion.helpfulVotes}</span>
          </button>

          <Link
            to={`/discussion/${discussion.id}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#687B63] transition-colors hover:text-[#576852] dark:text-[#82997B] dark:hover:text-[#93AA8C]"
          >
            <span>Read</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
