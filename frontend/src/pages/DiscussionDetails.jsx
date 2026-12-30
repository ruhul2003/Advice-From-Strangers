import { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  Bookmark,
  Eye,
  Heart,
  Share2,
  Flag,
  Trash2,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { useDiscussions } from '../context/DiscussionContext';
import { CATEGORY_MAP } from '../data/categories';
import AdviceCard from '../components/AdviceCard';
import ConfirmModal from '../components/ConfirmModal';
import EmptyState from '../components/EmptyState';
import {
  countTotalResponses,
  estimateReadingTime,
  formatFullDate,
  formatRelativeTime,
} from '../utils/formatters';

const REPORT_REASONS = [
  'Harassment or unkindness',
  'Identifiable personal information',
  'Spam or self-promotion',
  'Harmful or unsafe content',
];

export default function DiscussionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    discussions,
    bookmarkedIds,
    votedDiscussionIds,
    reportedIds,
    sessionAlias,
    toggleBookmark,
    toggleDiscussionHelpful,
    addResponse,
    deleteDiscussion,
    incrementView,
    reportContent,
  } = useDiscussions();

  const discussion = useMemo(
    () => discussions.find((d) => d.id === id),
    [discussions, id]
  );

  const [adviceText, setAdviceText] = useState('');
  const [adviceError, setAdviceError] = useState('');
  const [sortBy, setSortBy] = useState('helpful');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [reportTarget, setReportTarget] = useState(null);

  const viewedIdRef = useRef(null);
  useEffect(() => {
    if (discussion && viewedIdRef.current !== discussion.id) {
      viewedIdRef.current = discussion.id;
      incrementView(discussion.id);
    }
  }, [discussion, incrementView]);

  const sortedResponses = useMemo(() => {
    if (!discussion) return [];
    const list = [...discussion.responses];
    if (sortBy === 'newest') {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else {
      list.sort((a, b) => b.helpfulVotes - a.helpfulVotes);
    }
    return list;
  }, [discussion, sortBy]);

  const mostHelpfulId = useMemo(() => {
    if (!discussion || discussion.responses.length === 0) return null;
    let best = null;
    for (const resp of discussion.responses) {
      if (resp.helpfulVotes > 0 && (!best || resp.helpfulVotes > best.helpfulVotes)) {
        best = resp;
      }
    }
    return best ? best.id : null;
  }, [discussion]);

  if (!discussion) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          title="This story could not be found"
          description="It may have been deleted from your local browser storage or the link may be outdated."
          action={
            <Link
              to="/explore"
              className="rounded-[10px] bg-[#30263A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E]"
            >
              Back to Explore
            </Link>
          }
        />
      </div>
    );
  }

  const category = CATEGORY_MAP[discussion.category];
  const isBookmarked = bookmarkedIds.includes(discussion.id);
  const hasVoted = votedDiscussionIds.includes(discussion.id);
  const isReported = reportedIds.includes(discussion.id);
  const totalResponses = countTotalResponses(discussion.responses);
  const paragraphs = discussion.description.split(/\n+/).filter(Boolean);

  const handleShare = async () => {
    const shareUrl = window.location.href;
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
      toast.success('Link copied to clipboard');
    } catch {
      toast.error('Could not copy link automatically');
    }
  };

  const handleAdviceSubmit = (e) => {
    e.preventDefault();
    const trimmed = adviceText.trim();
    if (trimmed.length < 15) {
      setAdviceError(
        'Please share at least 15 characters so your perspective feels thoughtful and clear.'
      );
      return;
    }
    addResponse(discussion.id, trimmed);
    setAdviceText('');
    setAdviceError('');
  };

  const handleConfirmDelete = () => {
    deleteDiscussion(discussion.id);
    setDeleteModalOpen(false);
    navigate('/explore');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14 lg:px-12">
      {/* Back navigation */}
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E516E] transition-colors hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Explore</span>
      </Link>

      {/* Question Header */}
      <article className="mt-6 rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/explore?category=${discussion.category}`}
              className="rounded-full bg-[#EAE5F0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#30263A] transition-colors hover:bg-[#DFD7EA] dark:bg-[#30263A] dark:text-[#B5A3CC]"
            >
              {category?.name || discussion.category}
            </Link>
            <span className="rounded-full border border-[#E2DCEB] px-2.5 py-0.5 text-[11px] font-medium text-[#5E516E] dark:border-[#382D44] dark:text-[#C4B9D2]">
              {discussion.isLocalUserPost ? 'Your story · saved locally' : 'Sample story'}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleBookmark(discussion.id)}
              aria-pressed={isBookmarked}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark discussion'}
              className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                isBookmarked
                  ? 'border-[#30263A]/45 bg-[#EAE5F0] text-[#30263A] dark:border-[#B5A3CC]/45 dark:bg-[#30263A] dark:text-[#B5A3CC]'
                  : 'border-[#E2DCEB] text-[#5E516E] hover:text-[#30263A] dark:border-[#382D44] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]'
              }`}
            >
              <Bookmark
                className="h-3.5 w-3.5"
                fill={isBookmarked ? 'currentColor' : 'none'}
              />
              <span>{isBookmarked ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              aria-label="Share discussion link"
              className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E2DCEB] px-3 py-1.5 text-xs font-medium text-[#5E516E] transition-colors hover:text-[#30263A] dark:border-[#382D44] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>

        <h1 className="mt-5 font-serif text-3xl font-semibold leading-[1.25] tracking-[-0.015em] text-[#30263A] dark:text-[#F7F5FA] sm:text-4xl">
          {discussion.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5E516E] dark:text-[#C4B9D2]">
          <span className="font-semibold text-[#30263A] dark:text-[#F7F5FA]">
            {discussion.authorAlias}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={discussion.createdAt} title={formatFullDate(discussion.createdAt)}>
            {formatRelativeTime(discussion.createdAt)} ({formatFullDate(discussion.createdAt)})
          </time>
          <span aria-hidden="true">·</span>
          <span>{estimateReadingTime(discussion.description)}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5 text-[#30263A] dark:text-[#B5A3CC]" />
            {discussion.views} views
          </span>
        </div>

        <div className="mt-7 space-y-4 text-[17px] leading-[1.78] text-[#30263A]/90 dark:text-[#F7F5FA]/90">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {Array.isArray(discussion.tags) && discussion.tags.length > 0 && (
          <div className="mt-7 flex flex-wrap gap-2">
            {discussion.tags.map((tag) => (
              <Link
                key={tag}
                to={`/explore?q=${encodeURIComponent(tag)}`}
                className="rounded-lg bg-[#F7F5FA] px-2.5 py-1 text-xs text-[#5E516E] transition-colors hover:bg-[#EAE5F0] hover:text-[#30263A] dark:bg-[#18131E] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#B5A3CC]"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DCEB] pt-5 dark:border-[#382D44]">
          <button
            type="button"
            onClick={() => toggleDiscussionHelpful(discussion.id)}
            aria-pressed={hasVoted}
            className={`inline-flex items-center gap-2 rounded-[10px] border px-3.5 py-2 text-xs font-medium transition-colors ${
              hasVoted
                ? 'border-[#30263A]/45 bg-[#EAE5F0] text-[#30263A] dark:border-[#B5A3CC]/45 dark:bg-[#30263A] dark:text-[#B5A3CC]'
                : 'border-[#E2DCEB] text-[#5E516E] hover:text-[#30263A] dark:border-[#382D44] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]'
            }`}
          >
            <Heart className="h-3.5 w-3.5" fill={hasVoted ? 'currentColor' : 'none'} />
            <span>I relate to this ({discussion.helpfulVotes})</span>
          </button>

          <div className="flex items-center gap-3">
            {discussion.isLocalUserPost && (
              <button
                type="button"
                onClick={() => setDeleteModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E2DCEB] px-3 py-1.5 text-xs font-medium text-[#B84A3E] transition-colors hover:bg-[#FDF4F2] dark:border-[#382D44] dark:hover:bg-[#2B1B19]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete story</span>
              </button>
            )}

            <button
              type="button"
              disabled={isReported}
              onClick={() => setReportTarget({ id: discussion.id, type: 'story' })}
              className={`inline-flex items-center gap-1.5 text-xs transition-colors ${
                isReported
                  ? 'cursor-default text-[#88769F] dark:text-[#B5A3CC]'
                  : 'text-[#5E516E] hover:text-[#88769F] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{isReported ? 'Flagged' : 'Report'}</span>
            </button>
          </div>
        </div>
      </article>

      {/* Write Your Advice */}
      <section className="mt-10 rounded-2xl border border-[#E2DCEB] bg-[#FFFFFF] p-6 shadow-subtle dark:border-[#382D44] dark:bg-[#221B2B] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
            Offer your perspective
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#30263A] dark:text-[#B5A3CC]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Posting as {sessionAlias}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-[#5E516E] dark:text-[#C4B9D2]">
          Be kind. Be honest. Remember there&apos;s a real person behind every story.
        </p>

        <form onSubmit={handleAdviceSubmit} className="mt-4">
          <label htmlFor="advice-editor" className="sr-only">
            Write your advice
          </label>
          <textarea
            id="advice-editor"
            rows={4}
            maxLength={2000}
            value={adviceText}
            onChange={(e) => {
              setAdviceText(e.target.value);
              if (adviceError) setAdviceError('');
            }}
            placeholder="Share your thoughts. Someone might really need to hear them..."
            className="w-full resize-y rounded-xl border border-[#E2DCEB] bg-[#F7F5FA] p-4 text-[15px] leading-relaxed text-[#30263A] placeholder-[#5E516E] transition-colors focus:border-[#30263A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#382D44] dark:bg-[#18131E] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2] dark:focus:border-[#B5A3CC] dark:focus:bg-[#221B2B]"
          />

          {adviceError && (
            <p className="mt-2 text-xs font-medium text-[#88769F] dark:text-[#B5A3CC]">{adviceError}</p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs tabular-nums text-[#5E516E] dark:text-[#C4B9D2]">
              {adviceText.length} / 2000 characters
            </span>

            <button
              type="submit"
              className="rounded-[10px] bg-[#30263A] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
            >
              Submit Advice
            </button>
          </div>
        </form>
      </section>

      {/* Advice Section */}
      <section className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#30263A] dark:text-[#F7F5FA]">
              Perspectives from the community
            </h2>
            <p className="mt-1 text-xs text-[#5E516E] dark:text-[#C4B9D2]">
              {totalResponses} {totalResponses === 1 ? 'response' : 'responses'} shared
            </p>
          </div>

          {discussion.responses.length > 1 && (
            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-responses"
                className="text-xs text-[#5E516E] dark:text-[#C4B9D2]"
              >
                Sort:
              </label>
              <select
                id="sort-responses"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-[10px] border border-[#E2DCEB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#30263A] focus:border-[#30263A] focus:outline-none dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA]"
              >
                <option value="helpful">Most Helpful</option>
                <option value="newest">Newest First</option>
              </select>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-4">
          {sortedResponses.length === 0 ? (
            <EmptyState
              icon={MessageSquare}
              title="No perspectives yet"
              description="Sometimes the hardest part is starting the conversation. Share an honest, supportive thought above."
            />
          ) : (
            sortedResponses.map((resp) => (
              <AdviceCard
                key={resp.id}
                discussionId={discussion.id}
                response={resp}
                isMostHelpful={resp.id === mostHelpfulId}
                onRequestReport={(targetId, type) => setReportTarget({ id: targetId, type })}
              />
            ))
          )}
        </div>
      </section>

      {/* Delete confirmation modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete your story?"
        description="This will permanently remove your story and its responses from this browser. This action cannot be undone."
        confirmLabel="Delete Story"
        tone="danger"
      />

      {/* Report modal */}
      <ConfirmModal
        isOpen={Boolean(reportTarget)}
        onClose={() => setReportTarget(null)}
        onConfirm={(reason) => {
          if (reportTarget) {
            reportContent(reportTarget.id, reason);
          }
          setReportTarget(null);
        }}
        title={
          reportTarget?.type === 'story'
            ? 'Report this story'
            : 'Report this response'
        }
        description="Help keep Advice From Strangers respectful and safe. Your report is anonymous."
        confirmLabel="Submit Report"
        reasons={REPORT_REASONS}
      />
    </div>
  );
}
