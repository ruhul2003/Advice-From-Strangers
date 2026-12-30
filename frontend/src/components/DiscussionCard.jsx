import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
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
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group flex flex-col justify-between rounded-[14px] border border-[#DDDCD4] bg-[#FFFFFF] p-5 shadow-subtle transition-all duration-200 hover:border-[#C5C4BA] hover:shadow-elevated dark:border-[#2F312B] dark:bg-[#1C1D1A] dark:hover:border-[#42453C] sm:p-6"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/explore?category=${discussion.category}`}
              className="inline-flex items-center rounded-full bg-[#E7ECE2] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#465941] transition-colors hover:bg-[#DAE2D3] dark:bg-[#272D25] dark:text-[#A5BF9E] dark:hover:bg-[#31382E]"
            >
              {category?.name || discussion.category}
            </Link>
            {discussion.isLocalUserPost && (
              <span className="inline-flex items-center rounded-full border border-[#DDDCD4] px-2 py-0.5 text-[11px] font-medium text-[#5C5E58] dark:border-[#2F312B] dark:text-[#B0B2A9]">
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
                ? 'bg-[#E7ECE2] text-[#4E6249] dark:bg-[#272D25] dark:text-[#98B291]'
                : 'text-[#5C5E58] hover:bg-[#FAF9F6] hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:bg-[#242521] dark:hover:text-[#F4F3EE]'
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isBookmarked ? 'currentColor' : 'none'}
              strokeWidth={1.85}
            />
          </button>
        </div>

        <h3 className="mt-3.5 font-serif text-xl font-medium leading-snug tracking-[-0.01em] text-[#1D1E1C] dark:text-[#F4F3EE]">
          <Link
            to={`/discussion/${discussion.id}`}
            className="transition-colors hover:text-[#4E6249] dark:hover:text-[#98B291]"
          >
            {discussion.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-[14.5px] leading-relaxed text-[#5C5E58] dark:text-[#B0B2A9]">
          {discussion.excerpt}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE9E4] pt-4 dark:border-[#2B2C27]">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5C5E58] dark:text-[#B0B2A9]">
          <span className="font-medium text-[#1D1E1C] dark:text-[#F4F3EE]">
            {discussion.authorAlias}
          </span>
          <span aria-hidden="true">·</span>
          <span>{formatRelativeTime(discussion.createdAt)}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to={`/discussion/${discussion.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5E58] transition-colors hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:text-[#F4F3EE]"
            aria-label={`${totalResponses} responses`}
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>{totalResponses}</span>
          </Link>

          <button
            type="button"
            onClick={() => toggleDiscussionHelpful(discussion.id)}
            aria-pressed={hasVoted}
            aria-label={`Mark story helpful (${discussion.helpfulVotes} votes)`}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
              hasVoted
                ? 'bg-[#E7ECE2] text-[#4E6249] dark:bg-[#272D25] dark:text-[#98B291]'
                : 'text-[#5C5E58] hover:bg-[#FAF9F6] hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:bg-[#242521] dark:hover:text-[#F4F3EE]'
            }`}
          >
            <Heart
              className="h-3.5 w-3.5"
              fill={hasVoted ? 'currentColor' : 'none'}
              strokeWidth={1.85}
            />
            <span>{discussion.helpfulVotes}</span>
          </button>

          <Link
            to={`/discussion/${discussion.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#4E6249] transition-colors hover:text-[#3E5039] dark:text-[#98B291] dark:hover:text-[#B0C9A9]"
          >
            <span>Read</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
