import { CATEGORIES } from '../data/seed.js';
import { readDiscussions } from '../utils/store.js';

export async function listCategories(_req, res, next) {
  try {
    const discussions = await readDiscussions();
    const counts = discussions.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});

    const data = CATEGORIES.map((cat) => ({
      ...cat,
      discussionCount: counts[cat.id] || 0,
    }));

    res.json({ categories: data });
  } catch (err) {
    next(err);
  }
}
