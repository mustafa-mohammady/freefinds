import type { Request, Response } from 'express';
import { uploadImages } from '../config/cloudinary';
import { Item } from '../models/Item';
import {
  deleteItem,
  findAvailableItems,
  findItemDetails,
  findMyItems,
  toEditForm,
  updateItem,
} from '../services/itemService';
import mongoose from 'mongoose';
import { checkItem, readListFilters, readPhotoOrder, readPoint } from '../validators/itemValidator';

// POST /api/items   form data: title, category, address, latitude, longitude, details, photos
export async function addItem(req: Request, res: Response) {
  const photos = (req.files ?? []) as Express.Multer.File[];

  const error = checkItem(req.body, photos.length);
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

// GET /api/items/:id?lat=&lng=   one item for the details page
export async function getItem(req: Request, res: Response) {
  const id = String(req.params.id);
  const item = mongoose.isValidObjectId(id)
    ? await findItemDetails(id, res.locals.userId, readPoint(req.query))
    : null;

  if (!item) {
    return res.status(404).json({ message: 'This item does not exist anymore' });
  }
  res.json(item);
}

// ----- Only for the owner (requireOwner puts the item in res.locals.item) -----

// GET /api/items/mine/:id   the item for the Edit form
export function getMyItem(_req: Request, res: Response) {
  res.json(toEditForm(res.locals.item));
}

// PUT /api/items/:id   form data like "add", plus "order" (which photos, in which order)
export async function editItem(req: Request, res: Response) {
  const item = res.locals.item;
  const newFiles = (req.files ?? []) as Express.Multer.File[];
  const keptIds = item.photos.map((photo: { publicId: string }) => photo.publicId);

  const order = readPhotoOrder(req.body.order, keptIds, newFiles.length);
  const error = order ? checkItem(req.body, order.length) : 'Please choose 1–5 images';
  if (error || !order) {
    return res.status(400).json({ message: error });
  }

  res.json(toEditForm(await updateItem(item, req.body, order, newFiles)));
}

// DELETE /api/items/:id
export async function removeItem(_req: Request, res: Response) {
  await deleteItem(res.locals.item);
  res.json({ message: 'Item deleted' });
}

// POST /api/items/:id/taken  and  /available   (owner; "I picked it up" comes in #208)
export async function markTaken(_req: Request, res: Response) {
  await res.locals.item.set({ status: 'taken' }).save();
  res.json({ status: 'taken' });
}

export async function markAvailable(_req: Request, res: Response) {
  await res.locals.item.set({ status: 'available', takenBy: undefined }).save();
  res.json({ status: 'available' });
}
