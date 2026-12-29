import {
  readDiscussions,
  writeDiscussions,
  appendReport,
} from '../utils/store.js';
import { CATEGORIES } from '../data/seed.js';

const VALID_CATEGORIES = new Set(CATEGORIES.map((c) => c.id));

function countResponses(responses = []) {
  return responses.reduce(
    (sum, r) => sum + 1 + (Array.isArray(r.replies) ? r.replies.length : 0),
    0
  );
}

function generateAlias() {
  const num = Math.floor(100 + Math.random() * 899);
  return `Stranger #${num}`;
}

export async function listDiscussions(req, res, next) {
  try {
    const { category, q, filter = 'recent' } = req.query;
    let items = await readDiscussions();

    if (category && category !== 'all') {
      items = items.filter((d) => d.category === category);
    }

    if (q && q.trim()) {
      const needle = q.trim().toLowerCase();
      items = items.filter(
        (d) =>
          d.title.toLowerCase().includes(needle) ||
          d.description.toLowerCase().includes(needle) ||
          (d.tags || []).some((t) => t.toLowerCase().includes(needle))
      );
    }

    if (filter === 'unanswered') {
      items = items.filter((d) => countResponses(d.responses) === 0);
    }

    const sorted = [...items];
    if (filter === 'trending') {
      sorted.sort(
        (a, b) =>
          b.helpfulVotes * 2 +
          countResponses(b.responses) * 3 -
          (a.helpfulVotes * 2 + countResponses(a.responses) * 3)
      );
    } else if (filter === 'most-discussed') {
      sorted.sort(
        (a, b) => countResponses(b.responses) - countResponses(a.responses)
      );
    } else {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json({ discussions: sorted, total: sorted.length });
  } catch (err) {
    next(err);
  }
}

export async function getDiscussionById(req, res, next) {
  try {
    const { id } = req.params;
    const discussions = await readDiscussions();
    const idx = discussions.findIndex((d) => d.id === id);

    if (idx === -1) {
      return res.status(404).json({ error: 'Discussion not found' });
    }

    discussions[idx].views = (discussions[idx].views || 0) + 1;
    await writeDiscussions(discussions);

    res.json({ discussion: discussions[idx] });
  } catch (err) {
    next(err);
  }
}

export async function createDiscussion(req, res, next) {
  try {
    const { category, title, description, tags = [] } = req.body || {};

    if (!category || !VALID_CATEGORIES.has(category)) {
      return res.status(400).json({ error: 'A valid category is required' });
    }
    if (!title || title.trim().length < 12) {
      return res
        .status(400)
        .json({ error: 'Title must be at least 12 characters long' });
    }
    if (!description || description.trim().length < 40) {
      return res
        .status(400)
        .json({ error: 'Description must be at least 40 characters long' });
    }

    const cleanDescription = description.trim();
    const firstParagraph = cleanDescription.split(/\n+/)[0] || cleanDescription;
    const excerpt =
      firstParagraph.length > 180
        ? `${firstParagraph.slice(0, 177).trim()}...`
        : firstParagraph;

    const cleanTags = Array.isArray(tags)
      ? tags
          .map((t) => String(t).trim().toLowerCase())
          .filter(Boolean)
          .slice(0, 4)
      : [];

    const created = {
      id: `disc-${Date.now()}`,
      featured: false,
      category,
      title: title.trim(),
      excerpt,
      description: cleanDescription,
      authorAlias: generateAlias(),
      createdAt: new Date().toISOString(),
      views: 1,
      helpfulVotes: 0,
      tags: cleanTags,
      responses: [],
    };

    const discussions = await readDiscussions();
    discussions.unshift(created);
    await writeDiscussions(discussions);

    res.status(201).json({ discussion: created });
  } catch (err) {
    next(err);
  }
}

export async function deleteDiscussion(req, res, next) {
  try {
    const { id } = req.params;
    const discussions = await readDiscussions();
    const filtered = discussions.filter((d) => d.id !== id);

    if (filtered.length === discussions.length) {
      return res.status(404).json({ error: 'Discussion not found' });
    }

    await writeDiscussions(filtered);
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
}

export async function voteDiscussionHelpful(req, res, next) {
  try {
    const { id } = req.params;
    const delta = req.body?.delta === -1 ? -1 : 1;
    const discussions = await readDiscussions();
    const target = discussions.find((d) => d.id === id);

    if (!target) {
      return res.status(404).json({ error: 'Discussion not found' });
    }

    target.helpfulVotes = Math.max(0, (target.helpfulVotes || 0) + delta);
    await writeDiscussions(discussions);

    res.json({ helpfulVotes: target.helpfulVotes });
  } catch (err) {
    next(err);
  }
}

export async function addResponse(req, res, next) {
  try {
    const { id } = req.params;
    const { text } = req.body || {};

    if (!text || text.trim().length < 15) {
      return res
        .status(400)
        .json({ error: 'Response must be at least 15 characters long' });
    }

    const discussions = await readDiscussions();
    const target = discussions.find((d) => d.id === id);

    if (!target) {
      return res.status(404).json({ error: 'Discussion not found' });
    }

    const response = {
      id: `resp-${Date.now()}`,
      authorAlias: generateAlias(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
      helpfulVotes: 0,
      replies: [],
    };

    target.responses.push(response);
    await writeDiscussions(discussions);

    res.status(201).json({ response });
  } catch (err) {
    next(err);
  }
}

export async function voteResponseHelpful(req, res, next) {
  try {
    const { id, responseId } = req.params;
    const delta = req.body?.delta === -1 ? -1 : 1;
    const discussions = await readDiscussions();
    const target = discussions.find((d) => d.id === id);
    const resp = target?.responses.find((r) => r.id === responseId);

    if (!resp) {
      return res.status(404).json({ error: 'Response not found' });
    }

    resp.helpfulVotes = Math.max(0, (resp.helpfulVotes || 0) + delta);
    await writeDiscussions(discussions);

    res.json({ helpfulVotes: resp.helpfulVotes });
  } catch (err) {
    next(err);
  }
}

export async function addReply(req, res, next) {
  try {
    const { id, responseId } = req.params;
    const { text } = req.body || {};

    if (!text || text.trim().length < 5) {
      return res
        .status(400)
        .json({ error: 'Reply must be at least 5 characters long' });
    }

    const discussions = await readDiscussions();
    const target = discussions.find((d) => d.id === id);
    const resp = target?.responses.find((r) => r.id === responseId);

    if (!resp) {
      return res.status(404).json({ error: 'Response not found' });
    }

    const reply = {
      id: `reply-${Date.now()}`,
      authorAlias: generateAlias(),
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };

    resp.replies = resp.replies || [];
    resp.replies.push(reply);
    await writeDiscussions(discussions);

    res.status(201).json({ reply });
  } catch (err) {
    next(err);
  }
}

export async function submitReport(req, res, next) {
  try {
    const { targetId, targetType = 'discussion', reason = 'Unspecified' } = req.body || {};
    if (!targetId) {
      return res.status(400).json({ error: 'targetId is required' });
    }

    const report = {
      id: `rep-${Date.now()}`,
      targetId,
      targetType,
      reason,
      createdAt: new Date().toISOString(),
    };

    await appendReport(report);
    res.status(201).json({ reported: true, report });
  } catch (err) {
    next(err);
  }
}
