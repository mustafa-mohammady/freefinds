import type { NextFunction, Request, Response } from 'express';

// Only the owner may change an item. Use after loadItem.
export function requireOwner(_req: Request, res: Response, next: NextFunction) {
  if (String(res.locals.item.owner) !== res.locals.userId) {
    return res.status(403).json({ message: 'You can only change your own items' });
  }
  next();
}
