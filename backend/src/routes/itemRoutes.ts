import { Router } from 'express';
import {
  addItem,
  editItem,
  getMyItem,
  listItems,
  listMyItems,
  markAvailable,
  markTaken,
  removeItem,
} from '../controller/itemController';
import { requireAuth } from '../middleware/requireAuth';
import { requireOwner } from '../middleware/requireOwner';
import { uploadPhotos } from '../middleware/uploadPhotos';

export const itemRoutes = Router();

itemRoutes.use(requireAuth);

itemRoutes.get('/', listItems);
itemRoutes.post('/', uploadPhotos, addItem);

// Own items
itemRoutes.get('/mine', listMyItems);
itemRoutes.get('/mine/:id', requireOwner, getMyItem);
itemRoutes.put('/:id', requireOwner, uploadPhotos, editItem);
itemRoutes.delete('/:id', requireOwner, removeItem);
itemRoutes.post('/:id/taken', requireOwner, markTaken);
itemRoutes.post('/:id/available', requireOwner, markAvailable);
