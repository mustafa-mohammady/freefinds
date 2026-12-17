import { Router } from 'express';
import { deleteComment } from '../controller/commentController';
import { requireAuth } from '../middleware/requireAuth';

export const commentRoutes = Router();

commentRoutes.delete('/:id', requireAuth, deleteComment);
