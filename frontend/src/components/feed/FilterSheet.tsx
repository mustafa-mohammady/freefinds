import { useEffect, useRef } from 'react';
import type { FeedFilters } from '../../api/items';
import { DISTANCES } from './filterOptions';
import { CategoryField, MyLocationField, SortField } from './FilterFields';

type FilterSheetProps = {
  open: boolean;
  filters: FeedFilters;
  itemCount: string;
  onChange: (change: Partial<FeedFilters>) => void;
  onReset: () => void;
  onClose: () => void;
};

// Mobile: the "Filters" panel that opens from the bottom.
// Filters work right away; "Show … items" only closes the panel.
export default function FilterSheet({
  open,
  filters,
  itemCount,
  onChange,
  onReset,
  onClose,
}: FilterSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
    else dialogRef.current?.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()} // click on the dark part
      aria-labelledby="filters-title"
      className="mx-0 mt-auto mb-0 w-full max-w-none rounded-t-3xl bg-white px-6 pt-3 pb-6 text-ink backdrop:bg-black/40"
    >
      <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-gray-300" />
      <div className="mb-5 flex items-center justify-between">
        <h2 id="filters-title" className="text-2xl font-bold">
          Filters
        </h2>
        <button type="button" onClick={onReset} className="font-semibold text-brand underline">
          Reset
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <CategoryField filters={filters} onChange={onChange} idPrefix="sheet" />
        <MyLocationField filters={filters} onChange={onChange} idPrefix="sheet" />

        <div>
          <p className="mb-2 font-semibold">Distance</p>
          <div className="flex flex-wrap gap-2">
            {DISTANCES.map((km) => (
              <button
                key={km}
                type="button"
                aria-pressed={filters.km === km}
                onClick={() => onChange({ km })}
                className={`rounded-full border px-5 py-2 ${
                  filters.km === km
                    ? 'border-brand bg-brand font-semibold text-white'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {km === 'any' ? 'Any' : `${km} km`}
              </button>
            ))}
          </div>
          {!filters.point && (
            <p className="mt-2 text-sm text-gray-600">Set your location to use the distance.</p>
          )}
        </div>

        <SortField filters={filters} onChange={onChange} idPrefix="sheet" />

        <button
          type="button"
          onClick={onClose}
          className="mt-2 w-full rounded-lg bg-brand py-3 font-semibold text-white hover:bg-brand-dark"
        >
          Show {itemCount} items
        </button>
      </div>
    </dialog>
  );
}
