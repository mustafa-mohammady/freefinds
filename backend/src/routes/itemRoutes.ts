import { Router } from 'express';
import { addItem } from '../controller/itemController';
import { requireAuth } from '../middleware/requireAuth';
import { uploadPhotos } from '../middleware/uploadPhotos';

export const itemRoutes = Router();

itemRoutes.post('/', requireAuth, uploadPhotos, addItem);
