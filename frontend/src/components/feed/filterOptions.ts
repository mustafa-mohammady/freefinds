import type { FeedFilters } from '../../api/items';

export const DISTANCES = ['1', '2', '5', '10', '25', 'any'];

export const SORTS: { value: FeedFilters['sort']; label: string }[] = [
  { value: 'newest', label: 'Newest first' },
  { value: 'nearest', label: 'Nearest first' },
  { value: 'comments', label: 'Most comments' },
];

export const DEFAULT_FILTERS: FeedFilters = {
  q: '',
  category: '',
  address: '',
  point: null,
  km: '5',
  sort: 'newest',
};

export function distanceLabel(km: string) {
  return km === 'any' ? 'Any distance' : `Within ${km} km`;
}
