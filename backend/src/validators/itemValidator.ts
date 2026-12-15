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

// ---------- Items list (GET /api/items) ----------

export type ListFilters = {
  q?: string;
  category?: string;
  near?: { lat: number; lng: number; km?: number }; // km undefined = any distance
  sort: 'newest' | 'nearest' | 'comments';
  page: number;
};

type ListQuery = Record<string, string | undefined>;

// Reads the filters from the URL. Returns { filters } or { error }.
export function readListFilters(query: ListQuery): { filters?: ListFilters; error?: string } {
  const { q, category, lat, lng, km, sort = 'newest', page = '1' } = query;

  if (category && !CATEGORIES.includes(category)) {
    return { error: 'Unknown category' };
  }
  if (!['newest', 'nearest', 'comments'].includes(sort)) {
    return { error: 'sort must be newest, nearest or comments' };
  }
  const pageNumber = Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    return { error: 'page must be 1 or more' };
  }

  let near: ListFilters['near'];
  if (lat || lng) {
    const latitude = Number(lat);
    const longitude = Number(lng);
    if (!lat || !lng || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
      return { error: 'lat and lng must be a valid position' };
    }
    // km: default 5, "any" = no limit
    const distance = km === 'any' ? undefined : Number(km ?? 5);
    if (distance !== undefined && !(distance > 0)) {
      return { error: 'km must be a number above 0, or "any"' };
    }
    near = { lat: latitude, lng: longitude, km: distance };
  }
  if (sort === 'nearest' && !near) {
    return { error: 'sort=nearest needs lat and lng' };
  }

  return {
    filters: {
      q: q?.trim() || undefined,
      category,
      near,
      sort: sort as ListFilters['sort'],
      page: pageNumber,
    },
  };
}
