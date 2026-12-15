import { CATEGORIES } from '../models/Item';

type NewItem = {
  title?: string;
  category?: string;
  address?: string;
  latitude?: string;
  longitude?: string;
  details?: string;
};

// Checks a new item. Returns the error message, or null if all is OK.
export function checkNewItem(body: NewItem, photos: Express.Multer.File[]) {
  const title = body.title?.trim() ?? '';
  const latitude = Number(body.latitude);
  const longitude = Number(body.longitude);

  if (title.length < 3 || title.length > 80) {
    return 'Title must be 3–80 characters';
  }
  if (!CATEGORIES.includes(body.category ?? '')) {
    return 'Please choose a category';
  }
  if (
    !body.address?.trim() ||
    !body.latitude ||
    !body.longitude ||
    Math.abs(latitude) > 90 ||
    Math.abs(longitude) > 180
  ) {
    return 'Please choose the pick-up location';
  }
  if (photos.length < 1 || photos.length > 5) {
    return 'Please choose 1–5 images';
  }
  if ((body.details?.length ?? 0) > 1000) {
    return 'Details can have max. 1000 characters';
  }
  return null;
}
