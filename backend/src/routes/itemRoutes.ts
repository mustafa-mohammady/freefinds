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
import { loadItem } from '../middleware/loadItem';
import { requireOwner } from '../middleware/requireOwner';
import { uploadPhotos } from '../middleware/uploadPhotos';

export const itemRoutes = Router();

itemRoutes.use(requireAuth);

itemRoutes.get('/', listItems);
itemRoutes.post('/', uploadPhotos, addItem);
itemRoutes.get('/mine', listMyItems);
itemRoutes.get('/mine/:id', loadItem, requireOwner, getMyItem);
itemRoutes.get('/:id', getItem); // after /mine, so "mine" is not taken as an id

// Comments of an item
itemRoutes.get('/:id/comments', listComments);
itemRoutes.post('/:id/comments', addComment);

// Only the owner
itemRoutes.put('/:id', loadItem, requireOwner, uploadPhotos, editItem);
itemRoutes.delete('/:id', loadItem, requireOwner, removeItem);

// Taken: the owner or another user (checked in the controller)
itemRoutes.post('/:id/taken', loadItem, markTaken);
itemRoutes.post('/:id/available', loadItem, markAvailable);
