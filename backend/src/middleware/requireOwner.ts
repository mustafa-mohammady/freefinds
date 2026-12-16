import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { Item } from '../models/Item';

// Only the owner may change an item. Puts the item in res.locals.item.
export async function requireOwner(req: Request, res: Response, next: NextFunction) {
  const id = String(req.params.id);
  const item = mongoose.isValidObjectId(id) ? await Item.findById(id) : null;

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  if (String(item.owner) !== res.locals.userId) {
    return res.status(403).json({ message: 'You can only change your own items' });
  }
  res.locals.item = item;
  next();
}
