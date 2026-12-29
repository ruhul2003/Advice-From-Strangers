import { Router } from 'express';
import {
  listDiscussions,
  getDiscussionById,
  createDiscussion,
  deleteDiscussion,
  voteDiscussionHelpful,
  addResponse,
  voteResponseHelpful,
  addReply,
} from '../controllers/discussions.controller.js';

const router = Router();

router.get('/', listDiscussions);
router.post('/', createDiscussion);
router.get('/:id', getDiscussionById);
router.delete('/:id', deleteDiscussion);
router.post('/:id/helpful', voteDiscussionHelpful);
router.post('/:id/responses', addResponse);
router.post('/:id/responses/:responseId/helpful', voteResponseHelpful);
router.post('/:id/responses/:responseId/replies', addReply);

export default router;
