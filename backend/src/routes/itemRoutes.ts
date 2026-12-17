import { Router } from 'express';
import {
  addItem,
  editItem,
  getItem,
  getMyItem,
  listItems,
  listMyItems,
  markAvailable,
  markTaken,
  removeItem,
} from '../controller/itemController';
import { addComment, listComments } from '../controller/commentController';
import { requireAuth } from '../middleware/requireAuth';
import { requireOwner } from '../middleware/requireOwner';
import { uploadPhotos } from '../middleware/uploadPhotos';

export const itemRoutes = Router();

itemRoutes.use(requireAuth);

itemRoutes.get('/', listItems);
itemRoutes.post('/', uploadPhotos, addItem);
itemRoutes.get('/mine', listMyItems);
itemRoutes.get('/mine/:id', requireOwner, getMyItem);
itemRoutes.get('/:id', getItem); // after /mine, so "mine" is not taken as an id

// Comments of an item
itemRoutes.get('/:id/comments', listComments);
itemRoutes.post('/:id/comments', addComment);

// Only the owner
itemRoutes.put('/:id', requireOwner, uploadPhotos, editItem);
itemRoutes.delete('/:id', requireOwner, removeItem);
itemRoutes.post('/:id/taken', requireOwner, markTaken);
itemRoutes.post('/:id/available', requireOwner, markAvailable);
