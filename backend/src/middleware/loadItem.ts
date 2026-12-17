import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Item } from '../models/Item';

// Finds the item of the URL (:id). Puts it in res.locals.item, or answers 404.
export async function loadItem(req: Request, res: Response, next: NextFunction) {
  const id = String(req.params.id);
  const item = mongoose.isValidObjectId(id) ? await Item.findById(id) : null;

  if (!item) {
    return res.status(404).json({ message: 'This item does not exist anymore' });
  }
  res.locals.item = item;
  next();
}
