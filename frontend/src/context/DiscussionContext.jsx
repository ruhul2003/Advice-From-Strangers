import { createContext, useContext, useCallback, useMemo } from 'react';
import toast from 'react-hot-toast';
import { INITIAL_DISCUSSIONS } from '../data/discussions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateStrangerAlias } from '../utils/formatters';

const DiscussionContext = createContext(null);

export function DiscussionProvider({ children }) {
  const [discussions, setDiscussions] = useLocalStorage(
    'afs_discussions_v1',
    INITIAL_DISCUSSIONS
  );
  const [bookmarkedIds, setBookmarkedIds] = useLocalStorage('afs_bookmarks_v1', []);
  const [votedDiscussionIds, setVotedDiscussionIds] = useLocalStorage(
    'afs_voted_discussions_v1',
    []
  );
  const [votedResponseIds, setVotedResponseIds] = useLocalStorage(
    'afs_voted_responses_v1',
    []
  );
  const [reportedIds, setReportedIds] = useLocalStorage('afs_reported_v1', []);
  const [sessionAlias] = useLocalStorage('afs_session_alias_v1', generateStrangerAlias);

  const toggleBookmark = useCallback(
    (id) => {
      const isBookmarked = bookmarkedIds.includes(id);
      setBookmarkedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      toast.success(isBookmarked ? 'Removed from saved stories' : 'Story saved privately');
    },
    [bookmarkedIds, setBookmarkedIds]
  );

  const toggleDiscussionHelpful = useCallback(
    (id) => {
      const hasVoted = votedDiscussionIds.includes(id);
      setVotedDiscussionIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      setDiscussions((prev) =>
        prev.map((disc) =>
          disc.id === id
            ? {
                ...disc,
                helpfulVotes: Math.max(0, disc.helpfulVotes + (hasVoted ? -1 : 1)),
              }
            : disc
        )
      );
      if (!hasVoted) {
        toast.success('Marked as resonating');
      }
    },
    [votedDiscussionIds, setVotedDiscussionIds, setDiscussions]
  );

  const toggleResponseHelpful = useCallback(
    (discussionId, responseId) => {
      const hasVoted = votedResponseIds.includes(responseId);
      setVotedResponseIds((prev) =>
        prev.includes(responseId)
          ? prev.filter((item) => item !== responseId)
          : [...prev, responseId]
      );
      setDiscussions((prev) =>
        prev.map((disc) => {
          if (disc.id !== discussionId) return disc;
          return {
            ...disc,
            responses: disc.responses.map((resp) =>
              resp.id === responseId
                ? {
                    ...resp,
                    helpfulVotes: Math.max(0, resp.helpfulVotes + (hasVoted ? -1 : 1)),
                  }
                : resp
            ),
          };
        })
      );
      if (!hasVoted) {
        toast.success('Marked response as helpful');
      }
    },
    [votedResponseIds, setVotedResponseIds, setDiscussions]
  );

  const addDiscussion = useCallback(
    ({ category, title, description, tags = [] }) => {
      const cleanDesc = description.trim();
      const firstSentence = cleanDesc.split(/\n+/)[0] || cleanDesc;
      const excerpt =
        firstSentence.length > 180
          ? `${firstSentence.slice(0, 177).trim()}...`
          : firstSentence;

      const newDiscussion = {
        id: `disc-local-${Date.now()}`,
        featured: false,
        isSample: false,
        isLocalUserPost: true,
        category,
        title: title.trim(),
        excerpt,
        description: cleanDesc,
        authorAlias: sessionAlias,
        createdAt: new Date().toISOString(),
        views: 1,
        helpfulVotes: 0,
        tags,
        responses: [],
      };

      setDiscussions((prev) => [newDiscussion, ...prev]);
      toast.success('Your story has been shared anonymously');
      return newDiscussion;
    },
    [sessionAlias, setDiscussions]
  );

  const deleteDiscussion = useCallback(
    (id) => {
      setDiscussions((prev) => prev.filter((disc) => disc.id !== id));
      setBookmarkedIds((prev) => prev.filter((item) => item !== id));
      setVotedDiscussionIds((prev) => prev.filter((item) => item !== id));
      toast.success('Your local story was deleted');
    },
    [setDiscussions, setBookmarkedIds, setVotedDiscussionIds]
  );

  const addResponse = useCallback(
    (discussionId, text) => {
      const newResponse = {
        id: `resp-local-${Date.now()}`,
        authorAlias: sessionAlias,
        isLocalUserResponse: true,
        text: text.trim(),
        createdAt: new Date().toISOString(),
        helpfulVotes: 0,
        replies: [],
      };

      setDiscussions((prev) =>
        prev.map((disc) =>
          disc.id === discussionId
            ? { ...disc, responses: [...disc.responses, newResponse] }
            : disc
        )
      );
      toast.success('Your perspective has been added');
      return newResponse;
    },
    [sessionAlias, setDiscussions]
  );

  const addReply = useCallback(
    (discussionId, responseId, text) => {
      const newReply = {
        id: `reply-local-${Date.now()}`,
        authorAlias: sessionAlias,
        isLocalUserResponse: true,
        text: text.trim(),
        createdAt: new Date().toISOString(),
      };

      setDiscussions((prev) =>
        prev.map((disc) => {
          if (disc.id !== discussionId) return disc;
          return {
            ...disc,
            responses: disc.responses.map((resp) =>
              resp.id === responseId
                ? { ...resp, replies: [...(resp.replies || []), newReply] }
                : resp
            ),
          };
        })
      );
      toast.success('Reply added');
      return newReply;
    },
    [sessionAlias, setDiscussions]
  );

  const incrementView = useCallback(
    (discussionId) => {
      setDiscussions((prev) =>
        prev.map((disc) =>
          disc.id === discussionId ? { ...disc, views: (disc.views || 0) + 1 } : disc
        )
      );
    },
    [setDiscussions]
  );

  const reportContent = useCallback(
    (targetId, reason) => {
      setReportedIds((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
      toast.success(
        reason
          ? `Flagged for review (${reason}). Thank you for keeping this space safe.`
          : 'Flagged for review. Thank you for keeping this space safe.'
      );
    },
    [setReportedIds]
  );

  const resetLocalData = useCallback(() => {
    setDiscussions(INITIAL_DISCUSSIONS);
    setBookmarkedIds([]);
    setVotedDiscussionIds([]);
    setVotedResponseIds([]);
    setReportedIds([]);
    toast.success('Local activity reset to sample stories');
  }, [
    setDiscussions,
    setBookmarkedIds,
    setVotedDiscussionIds,
    setVotedResponseIds,
    setReportedIds,
  ]);

  const localUserPostsCount = useMemo(
    () => discussions.filter((d) => d.isLocalUserPost).length,
    [discussions]
  );

  const value = {
    discussions,
    bookmarkedIds,
    votedDiscussionIds,
    votedResponseIds,
    reportedIds,
    sessionAlias,
    localUserPostsCount,
    toggleBookmark,
    toggleDiscussionHelpful,
    toggleResponseHelpful,
    addDiscussion,
    deleteDiscussion,
    addResponse,
    addReply,
    incrementView,
    reportContent,
    resetLocalData,
  };

  return (
    <DiscussionContext.Provider value={value}>{children}</DiscussionContext.Provider>
  );
}

export function useDiscussions() {
  const context = useContext(DiscussionContext);
  if (!context) {
    throw new Error('useDiscussions must be used within a DiscussionProvider');
  }
  return context;
}
