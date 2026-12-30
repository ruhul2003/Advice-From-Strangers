import { useState } from 'react';
import { ThumbsUp, CornerDownRight, Flag, Award } from 'lucide-react';
import AnonymousAvatar from './AnonymousAvatar';
import { useDiscussions } from '../context/DiscussionContext';
import { formatRelativeTime } from '../utils/formatters';

export default function AdviceCard({
  discussionId,
  response,
  isMostHelpful = false,
  onRequestReport,
}) {
  const {
    votedResponseIds,
    reportedIds,
    sessionAlias,
    toggleResponseHelpful,
    addReply,
  } = useDiscussions();

  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyError, setReplyError] = useState('');

  const hasVoted = votedResponseIds.includes(response.id);
  const isReported = reportedIds.includes(response.id);

  const handleReplySubmit = (e) => {
    e.preventDefault();
    const trimmed = replyText.trim();
    if (trimmed.length < 5) {
      setReplyError('Please write at least a few words before posting your reply.');
      return;
    }
    addReply(discussionId, response.id, trimmed);
    setReplyText('');
    setReplyError('');
    setIsReplying(false);
  };

  const paragraphs = response.text.split(/\n+/).filter(Boolean);

  return (
    <article
      className={`rounded-[14px] border bg-[#FFFFFF] p-5 shadow-subtle transition-colors dark:bg-[#221B2B] sm:p-6 ${
        isMostHelpful
          ? 'border-[#30263A]/50 dark:border-[#B5A3CC]/55'
          : 'border-[#E2DCEB] dark:border-[#382D44]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <AnonymousAvatar alias={response.authorAlias} size="md" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#30263A] dark:text-[#F7F5FA]">
                {response.authorAlias}
              </span>
              {response.isLocalUserResponse && (
                <span className="rounded-full border border-[#E2DCEB] px-2 py-0.5 text-[11px] font-medium text-[#5E516E] dark:border-[#382D44] dark:text-[#C4B9D2]">
                  Your reply · local
                </span>
              )}
            </div>
            <p className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
              {formatRelativeTime(response.createdAt)}
            </p>
          </div>
        </div>

        {isMostHelpful && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE5F0] px-3 py-1 text-xs font-semibold text-[#30263A] dark:bg-[#30263A] dark:text-[#B5A3CC]">
            <Award className="h-3.5 w-3.5" strokeWidth={1.85} />
            Most Helpful
          </span>
        )}
      </div>

      <div className="mt-4 space-y-3 text-base leading-[1.72] text-[#30263A]/90 dark:text-[#F7F5FA]/90">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DCEB] pt-3.5 dark:border-[#382D44]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleResponseHelpful(discussionId, response.id)}
            aria-pressed={hasVoted}
            className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-medium transition-colors ${
              hasVoted
                ? 'border-[#30263A]/45 bg-[#EAE5F0] text-[#30263A] dark:border-[#B5A3CC]/45 dark:bg-[#30263A] dark:text-[#B5A3CC]'
                : 'border-[#E2DCEB] bg-transparent text-[#5E516E] hover:border-[#C5B9D4] hover:text-[#30263A] dark:border-[#382D44] dark:text-[#C4B9D2] dark:hover:border-[#4F4060] dark:hover:text-[#F7F5FA]'
            }`}
          >
            <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Helpful</span>
            <span className="ml-0.5 tabular-nums opacity-90">{response.helpfulVotes}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsReplying((prev) => !prev);
              setReplyError('');
            }}
            className="inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-medium text-[#5E516E] transition-colors hover:bg-[#F7F5FA] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:bg-[#30263A] dark:hover:text-[#F7F5FA]"
          >
            <CornerDownRight className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>Reply</span>
          </button>
        </div>

        <button
          type="button"
          disabled={isReported}
          onClick={() => onRequestReport(response.id, 'response')}
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs transition-colors ${
            isReported
              ? 'cursor-default text-[#88769F] dark:text-[#B5A3CC]'
              : 'text-[#5E516E] hover:text-[#88769F] dark:text-[#C4B9D2] dark:hover:text-[#B5A3CC]'
          }`}
        >
          <Flag className="h-3 w-3" strokeWidth={1.75} />
          <span>{isReported ? 'Flagged' : 'Report'}</span>
        </button>
      </div>

      {isReplying && (
        <form
          onSubmit={handleReplySubmit}
          className="mt-4 rounded-xl border border-[#E2DCEB] bg-[#F7F5FA] p-4 dark:border-[#382D44] dark:bg-[#18131E]"
        >
          <label htmlFor={`reply-${response.id}`} className="sr-only">
            Write a reply to {response.authorAlias}
          </label>
          <textarea
            id={`reply-${response.id}`}
            rows={3}
            maxLength={800}
            value={replyText}
            onChange={(e) => {
              setReplyText(e.target.value);
              if (replyError) setReplyError('');
            }}
            placeholder={`Add a thoughtful follow-up as ${sessionAlias}...`}
            className="w-full resize-y rounded-lg border border-[#E2DCEB] bg-[#FFFFFF] p-3 text-sm text-[#30263A] placeholder-[#5E516E] focus:border-[#30263A] focus:outline-none dark:border-[#382D44] dark:bg-[#221B2B] dark:text-[#F7F5FA] dark:placeholder-[#C4B9D2] dark:focus:border-[#B5A3CC]"
          />
          {replyError && (
            <p className="mt-1.5 text-xs text-[#88769F] dark:text-[#B5A3CC]">{replyError}</p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
              Posting anonymously as {sessionAlias}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsReplying(false)}
                className="rounded-[10px] px-3 py-1.5 text-xs font-medium text-[#5E516E] hover:text-[#30263A] dark:text-[#C4B9D2] dark:hover:text-[#F7F5FA]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-[10px] bg-[#30263A] px-3.5 py-1.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#463854] dark:bg-[#B5A3CC] dark:text-[#18131E] dark:hover:bg-[#C6B6DA]"
              >
                Post Reply
              </button>
            </div>
          </div>
        </form>
      )}

      {Array.isArray(response.replies) && response.replies.length > 0 && (
        <div className="mt-4 space-y-3 border-l-2 border-[#E2DCEB] pl-4 dark:border-[#382D44]">
          {response.replies.map((reply) => (
            <div key={reply.id} className="pt-1">
              <div className="flex items-center gap-2">
                <AnonymousAvatar alias={reply.authorAlias} size="sm" />
                <span className="text-xs font-medium text-[#30263A] dark:text-[#F7F5FA]">
                  {reply.authorAlias}
                </span>
                <span className="text-xs text-[#5E516E] dark:text-[#C4B9D2]">
                  · {formatRelativeTime(reply.createdAt)}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#30263A]/85 dark:text-[#F7F5FA]/85">
                {reply.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
