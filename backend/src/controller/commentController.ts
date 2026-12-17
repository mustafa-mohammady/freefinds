import type { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Comment } from '../models/Comment';
import { Item } from '../models/Item';
import { createComment, findComments } from '../services/commentService';

async function findItem(id: unknown) {
  return mongoose.isValidObjectId(id) ? Item.findById(id) : null;
}

// GET /api/items/:id/comments   oldest first
export async function listComments(req: Request, res: Response) {
  const item = await findItem(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'This item does not exist anymore' });
  }
  res.json(await findComments(item.id));
}

// POST /api/items/:id/comments   body: { text }
export async function addComment(req: Request, res: Response) {
  const text = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
  if (text.length < 1 || text.length > 500) {
    return res.status(400).json({ message: 'A comment must be 1–500 characters' });
  }

  const item = await findItem(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'This item does not exist anymore' });
  }
  if (item.status === 'taken') {
    return res.status(400).json({ message: 'Comments are closed, the item has been taken' });
  }

  res.status(201).json(await createComment(item.id, res.locals.userId, text));
}

// DELETE /api/comments/:id   only the author or the owner of the item
export async function deleteComment(req: Request, res: Response) {
  const id = String(req.params.id);
  const comment = mongoose.isValidObjectId(id) ? await Comment.findById(id) : null;
  if (!comment) {
    return res.status(404).json({ message: 'Comment not found' });
  }

  const item = await Item.findById(comment.item);
  const userId = res.locals.userId;
  if (String(comment.author) !== userId && String(item?.owner) !== userId) {
    return res.status(403).json({ message: 'You can only delete your own comments' });
  }

  await comment.deleteOne();
  res.json({ message: 'Comment deleted' });
}
