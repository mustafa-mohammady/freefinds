// Address <-> map point with OpenStreetMap (Nominatim, free)

export type Point = { lat: number; lng: number };

const NOMINATIM = 'https://nominatim.openstreetmap.org';

// Point -> address text, e.g. "Oranienstraße, Kreuzberg, Berlin"
export async function getAddress({ lat, lng }: Point): Promise<string> {
  const response = await fetch(`${NOMINATIM}/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
  const data = await response.json();
  const a = data.address ?? {};
  const parts = [a.road, a.suburb ?? a.neighbourhood, a.city ?? a.town ?? a.village];
  return parts.filter(Boolean).join(', ');
}

// Address text -> point (null if nothing found)
export async function findAddress(address: string): Promise<Point | null> {
  const response = await fetch(
    `${NOMINATIM}/search?format=jsonv2&limit=1&q=${encodeURIComponent(address)}`,
  );
  const [first] = await response.json();
  return first ? { lat: Number(first.lat), lng: Number(first.lon) } : null;
}
