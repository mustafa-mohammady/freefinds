import type { Request, Response } from 'express';
import { uploadImages } from '../config/cloudinary';
import { Item } from '../models/Item';
import { findAvailableItems, findMyItems } from '../services/itemService';
import { checkNewItem, readListFilters } from '../validators/itemValidator';

// POST /api/items   form data: title, category, address, latitude, longitude, details, photos
export async function addItem(req: Request, res: Response) {
  const photos = (req.files ?? []) as Express.Multer.File[];

  const error = checkNewItem(req.body, photos);
  if (error) {
    return res.status(400).json({ message: error });
  }

  const { title, category, address, latitude, longitude, details } = req.body;
  const item = await Item.create({
    title,
    category,
    details,
    address,
    location: { type: 'Point', coordinates: [Number(longitude), Number(latitude)] },
    photos: await uploadImages(photos),
    owner: res.locals.userId,
  });

  res.status(201).json(item);
}

// GET /api/items?q=&category=&lat=&lng=&km=&sort=&page=
export async function listItems(req: Request, res: Response) {
  const { filters, error } = readListFilters(req.query);
  if (!filters) {
    return res.status(400).json({ message: error });
  }

  res.json(await findAvailableItems(filters));
}

// GET /api/items/mine   own items, available and taken
export async function listMyItems(_req: Request, res: Response) {
  res.json(await findMyItems(res.locals.userId));
}
