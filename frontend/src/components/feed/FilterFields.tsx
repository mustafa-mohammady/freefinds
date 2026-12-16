import type { FeedFilters } from '../../api/items';
import { CATEGORIES } from '../../utils/categories';
import { DISTANCES, distanceLabel, SORTS } from './filterOptions';
import LocationField from './LocationField';
import SelectField from './SelectField';

type Props = {
  filters: FeedFilters;
  onChange: (change: Partial<FeedFilters>) => void;
  idPrefix: string; // the bar and the panel are both on the page
};

const categoryOptions = [
  { value: '', label: 'All categories' },
  ...CATEGORIES.map((name) => ({ value: name, label: name })),
];

export function CategoryField({ filters, onChange, idPrefix }: Props) {
  return (
    <SelectField
      id={`${idPrefix}-category`}
      label="Category"
      value={filters.category}
      options={categoryOptions}
      onChange={(category) => onChange({ category })}
    />
  );
}

export function MyLocationField({ filters, onChange, idPrefix }: Props) {
  return (
    <LocationField
      id={`${idPrefix}-location`}
      address={filters.address}
      onChange={(change) => onChange(change)}
    />
  );
}

export function DistanceSelect({ filters, onChange, idPrefix }: Props) {
  return (
    <SelectField
      id={`${idPrefix}-distance`}
      label="Distance"
      value={filters.km}
      options={DISTANCES.map((km) => ({ value: km, label: distanceLabel(km) }))}
      onChange={(km) => onChange({ km })}
    />
  );
}

export function SortField({ filters, onChange, idPrefix }: Props) {
  return (
    <SelectField
      id={`${idPrefix}-sort`}
      label="Sort by"
      value={filters.sort}
      // "Nearest first" needs a location
      options={SORTS.map((sort) => ({
        ...sort,
        disabled: sort.value === 'nearest' && !filters.point,
      }))}
      onChange={(sort) => onChange({ sort: sort as FeedFilters['sort'] })}
    />
  );
}
