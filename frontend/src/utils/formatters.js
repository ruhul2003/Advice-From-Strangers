/**
 * Format an ISO timestamp into a human-friendly relative time string.
 */
export function formatRelativeTime(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  const diffMs = Date.now() - date.getTime();
  const diffSeconds = Math.max(0, Math.floor(diffMs / 1000));

  if (diffSeconds < 60) return 'Just now';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) {
    return `${diffMinutes} ${diffMinutes === 1 ? 'minute' : 'minutes'} ago`;
  }
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
  }
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) {
    return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format full readable date for detail view.
 */
export function formatFullDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Count total advice items (top-level responses + nested replies).
 */
export function countTotalResponses(responses = []) {
  return responses.reduce((sum, resp) => {
    const replyCount = Array.isArray(resp.replies) ? resp.replies.length : 0;
    return sum + 1 + replyCount;
  }, 0);
}

/**
 * Generate a calm deterministic anonymous alias like "Stranger #318".
 */
export function generateStrangerAlias() {
  const num = Math.floor(100 + Math.random() * 899);
  return `Stranger #${num}`;
}

/**
 * Estimate reading time in minutes for a story description.
 */
export function estimateReadingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} min read`;
}
