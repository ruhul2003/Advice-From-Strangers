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
      className={`rounded-[14px] border bg-[#FFFFFF] p-5 shadow-subtle transition-colors dark:bg-[#1C1D1A] sm:p-6 ${
        isMostHelpful
          ? 'border-[#4E6249]/55 dark:border-[#8FA888]/55'
          : 'border-[#DDDCD4] dark:border-[#2F312B]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <AnonymousAvatar alias={response.authorAlias} size="md" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-[#1D1E1C] dark:text-[#F4F3EE]">
                {response.authorAlias}
              </span>
              {response.isLocalUserResponse && (
                <span className="rounded-full border border-[#DDDCD4] px-2 py-0.5 text-[11px] font-medium text-[#5C5E58] dark:border-[#2F312B] dark:text-[#B0B2A9]">
                  Your reply · local
                </span>
              )}
            </div>
            <p className="text-xs text-[#5C5E58] dark:text-[#B0B2A9]">
              {formatRelativeTime(response.createdAt)}
            </p>
          </div>
        </div>

        {isMostHelpful && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7ECE2] px-3 py-1 text-xs font-semibold text-[#465941] dark:bg-[#272D25] dark:text-[#A5BF9E]">
            <Award className="h-3.5 w-3.5" strokeWidth={1.85} />
            Most Helpful
          </span>
        )}
      </div>

      <div className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[#1D1E1C]/90 dark:text-[#F4F3EE]/90">
        {paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE9E4] pt-3.5 dark:border-[#2B2C27]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleResponseHelpful(discussionId, response.id)}
            aria-pressed={hasVoted}
            className={`inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-medium transition-colors ${
              hasVoted
                ? 'border-[#4E6249]/45 bg-[#E7ECE2] text-[#465941] dark:border-[#8FA888]/45 dark:bg-[#272D25] dark:text-[#A5BF9E]'
                : 'border-[#DDDCD4] bg-transparent text-[#5C5E58] hover:border-[#C5C4BA] hover:text-[#1D1E1C] dark:border-[#2F312B] dark:text-[#B0B2A9] dark:hover:border-[#42453C] dark:hover:text-[#F4F3EE]'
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
            className="inline-flex items-center gap-1.5 rounded-[10px] px-2.5 py-1.5 text-xs font-medium text-[#5C5E58] transition-colors hover:bg-[#FAF9F6] hover:text-[#1D1E1C] dark:text-[#B0B2A9] dark:hover:bg-[#242521] dark:hover:text-[#F4F3EE]"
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
              ? 'cursor-default text-[#C98A3F]'
              : 'text-[#5C5E58] hover:text-[#C98A3F] dark:text-[#B0B2A9] dark:hover:text-[#E0A862]'
          }`}
        >
          <Flag className="h-3 w-3" strokeWidth={1.75} />
          <span>{isReported ? 'Flagged' : 'Report'}</span>
        </button>
      </div>

      {isReplying && (
        <form
          onSubmit={handleReplySubmit}
          className="mt-4 rounded-xl border border-[#EAE9E4] bg-[#FAF9F6] p-4 dark:border-[#2B2C27] dark:bg-[#141513]"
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
            className="w-full resize-y rounded-lg border border-[#EAE9E4] bg-[#FFFFFF] p-3 text-sm text-[#20211F] placeholder-[#777873] focus:border-[#687B63] focus:outline-none dark:border-[#2B2C27] dark:bg-[#1C1D1A] dark:text-[#F2F1EC] dark:placeholder-[#9D9E96] dark:focus:border-[#82997B]"
          />
          {replyError && (
            <p className="mt-1.5 text-xs text-[#D69B54]">{replyError}</p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
              Posting anonymously as {sessionAlias}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsReplying(false)}
                className="rounded-[10px] px-3 py-1.5 text-xs font-medium text-[#777873] hover:text-[#20211F] dark:text-[#9D9E96] dark:hover:text-[#F2F1EC]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-[10px] bg-[#687B63] px-3.5 py-1.5 text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#576852] dark:bg-[#82997B] dark:text-[#141513] dark:hover:bg-[#93AA8C]"
              >
                Post Reply
              </button>
            </div>
          </div>
        </form>
      )}

      {Array.isArray(response.replies) && response.replies.length > 0 && (
        <div className="mt-4 space-y-3 border-l-2 border-[#EAE9E4] pl-4 dark:border-[#2B2C27]">
          {response.replies.map((reply) => (
            <div key={reply.id} className="pt-1">
              <div className="flex items-center gap-2">
                <AnonymousAvatar alias={reply.authorAlias} size="sm" />
                <span className="text-xs font-medium text-[#20211F] dark:text-[#F2F1EC]">
                  {reply.authorAlias}
                </span>
                <span className="text-xs text-[#777873] dark:text-[#9D9E96]">
                  · {formatRelativeTime(reply.createdAt)}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#20211F]/85 dark:text-[#F2F1EC]/85">
                {reply.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
