// Talks to the backend about items

// Save a new item with its photos. Throws the server message on error.
export async function addItem(formData: FormData) {
  const response = await fetch('/api/items', {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message ?? 'Something went wrong. Please try again.');
  }
  return data;
}

// ---------- Items list (feed) ----------

export type Person = { name: string; image?: string };

export type FeedComment = {
  id: string;
  text: string;
  createdAt: string;
  authorId?: string | null;
  author?: Person;
};

export type FeedItem = {
  id: string;
  title: string;
  details?: string;
  category: string;
  photos: string[];
  distanceKm?: number;
  owner: Person | null;
  createdAt: string;
  commentCount: number;
  comments: FeedComment[]; // the two newest
};

export type FeedFilters = {
  q: string;
  category: string; // '' = all
  address: string;
  point: { lat: number; lng: number } | null;
  km: string; // '1' | '2' | '5' | '10' | '25' | 'any'
  sort: 'newest' | 'nearest' | 'comments';
};

export async function listItems(
  filters: FeedFilters,
  page: number,
  signal?: AbortSignal,
): Promise<{ items: FeedItem[]; hasMore: boolean }> {
  const params = new URLSearchParams({ sort: filters.sort, page: String(page) });
  if (filters.q.trim()) params.set('q', filters.q.trim());
  if (filters.category) params.set('category', filters.category);
  if (filters.point) {
    params.set('lat', String(filters.point.lat));
    params.set('lng', String(filters.point.lng));
    params.set('km', filters.km);
  }

  const response = await fetch(`/api/items?${params}`, { credentials: 'include', signal });
  if (!response.ok) {
    throw new Error('Something went wrong.');
  }
  return response.json();
}

// ---------- My items ----------

export type MyItem = {
  id: string;
  title: string;
  status: 'available' | 'taken';
  cover: string;
  photoCount: number;
  createdAt: string;
};

// fetch + the server message as error
async function send(url: string, options: RequestInit = {}) {
  const response = await fetch(url, { credentials: 'include', ...options });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message ?? 'Something went wrong. Please try again.');
  }
  return data;
}

export function listMyItems(): Promise<MyItem[]> {
  return send('/api/items/mine');
}

export function deleteItem(id: string) {
  return send(`/api/items/${id}`, { method: 'DELETE' });
}

export function setItemStatus(id: string, status: MyItem['status']) {
  return send(`/api/items/${id}/${status}`, { method: 'POST' });
}

// ---------- Edit item ----------

export type ItemForEdit = {
  id: string;
  title: string;
  category: string;
  details: string;
  address: string;
  latitude: number;
  longitude: number;
  photos: { publicId: string; url: string }[];
};

export function getMyItem(id: string): Promise<ItemForEdit> {
  return send(`/api/items/mine/${id}`);
}

// formData like addItem, plus "order" (which saved photos stay, and where the new ones go)
export function editItem(id: string, formData: FormData) {
  return send(`/api/items/${id}`, { method: 'PUT', body: formData });
}

// ---------- Item details ----------

export type ItemDetails = {
  id: string;
  title: string;
  details?: string;
  category: string;
  status: 'available' | 'taken';
  photos: string[];
  owner: (Person & { username?: string }) | null;
  isOwner: boolean;
  createdAt: string;
  distanceKm?: number;
  directions: { lat: number; lng: number }; // about 100 m exact, for Google Maps
  commentCount: number;
  comments: FeedComment[]; // newest first
};

// point: where the user is (from the feed), to show the distance
export function getItem(
  id: string,
  point?: { lat: number; lng: number } | null,
): Promise<ItemDetails> {
  const params = point ? `?lat=${point.lat}&lng=${point.lng}` : '';
  return send(`/api/items/${id}${params}`);
}
