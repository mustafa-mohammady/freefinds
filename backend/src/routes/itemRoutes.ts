import { Router } from 'express';
import { addItem, listItems } from '../controller/itemController';
import { requireAuth } from '../middleware/requireAuth';
import { uploadPhotos } from '../middleware/uploadPhotos';

export const itemRoutes = Router();

itemRoutes.get('/', requireAuth, listItems);
itemRoutes.post('/', requireAuth, uploadPhotos, addItem);
