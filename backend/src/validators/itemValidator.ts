import { CATEGORIES } from '../models/Item';

type NewItem = {
  title?: string;
  category?: string;
  address?: string;
  latitude?: string;
  longitude?: string;
  details?: string;
};

// Checks a new or changed item. Returns the error message, or null if all is OK.
export function checkItem(body: NewItem, photoCount: number) {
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
  if (photoCount < 1 || photoCount > 5) {
    return 'Please choose 1–5 images';
  }
  if ((body.details?.length ?? 0) > 1000) {
    return 'Details can have max. 1000 characters';
  }
  return null;
}

// Edit: "order" says which photos to keep and where the new ones go, e.g.
// ["freefinds/abc", "new", "freefinds/def"]  ("new" = the next uploaded file)
// Returns the list of entries, or null if it does not fit the item and the files.
export function readPhotoOrder(order: unknown, keptIds: string[], newCount: number) {
  let list: unknown;
  try {
    list = JSON.parse(String(order));
  } catch {
    return null;
  }
  if (!Array.isArray(list) || !list.every((entry) => typeof entry === 'string')) return null;

  const kept = list.filter((entry) => entry !== 'new');
  const allKnown = kept.every((id) => keptIds.includes(id)) && new Set(kept).size === kept.length;
  const newOk = list.length - kept.length === newCount;
  return allKnown && newOk ? (list as string[]) : null;
}

// ---------- Items list (GET /api/items) ----------

export type ListFilters = {
  q?: string;
  category?: string;
  near?: { lat: number; lng: number; km?: number }; // km undefined = any distance
  sort: 'newest' | 'nearest' | 'comments';
  page: number;
};

const SORTS: ListFilters['sort'][] = ['newest', 'nearest', 'comments'];

// Only plain text from the URL. "?q=a&q=b" (an array) or other tricks are ignored.
function text(value: unknown) {
  return typeof value === 'string' ? value : undefined;
}

// Reads the filters from the URL. Returns { filters } or { error }.
// Only our own values go into the database query, never the raw URL values.
export function readListFilters(query: Record<string, unknown>): {
  filters?: ListFilters;
  error?: string;
} {
  const q = text(query.q)?.trim().slice(0, 100);
  const lat = text(query.lat);
  const lng = text(query.lng);
  const km = text(query.km);

  // Category and sort: take the value from our own lists
  const categoryText = text(query.category);
  const category = CATEGORIES.find((name) => name === categoryText);
  if (categoryText && !category) {
    return { error: 'Unknown category' };
  }
  const sort = SORTS.find((name) => name === (text(query.sort) ?? 'newest'));
  if (!sort) {
    return { error: 'sort must be newest, nearest or comments' };
  }
  const page = Number(text(query.page) ?? '1');
  if (!Number.isInteger(page) || page < 1) {
    return { error: 'page must be 1 or more' };
  }

  let near: ListFilters['near'];
  if (lat || lng) {
    const latitude = Number(lat);
    const longitude = Number(lng);
    if (!lat || !lng || !(Math.abs(latitude) <= 90) || !(Math.abs(longitude) <= 180)) {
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

  return { filters: { q: q || undefined, category, near, sort, page } };
}

// Details page: optional ?lat=&lng= for the distance. Wrong values are ignored.
export function readPoint(query: Record<string, unknown>) {
  const lat = Number(text(query.lat) || NaN);
  const lng = Number(text(query.lng) || NaN);
  const ok = Math.abs(lat) <= 90 && Math.abs(lng) <= 180; // false for NaN
  return ok ? { lat, lng } : undefined;
}
