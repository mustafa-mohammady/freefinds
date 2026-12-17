import { useEffect, useState } from 'react';
import {
  listItems,
  setItemStatus,
  type FeedComment,
  type FeedFilters,
  type FeedItem,
} from '../api/items';
import ConfirmDialog from '../components/ConfirmDialog';
import {
  CategoryField,
  DistanceSelect,
  MyLocationField,
  SortField,
} from '../components/feed/FilterFields';
import { DEFAULT_FILTERS, distanceLabel } from '../components/feed/filterOptions';
import FilterSheet from '../components/feed/FilterSheet';
import ItemPost from '../components/feed/ItemPost';
import FormField, { inputClass } from '../components/FormField';
import { CloseIcon, FilterIcon, SearchIcon } from '../components/icons';
import { useMessage } from '../components/messages/messageContext';
import PageHeader from '../components/PageHeader';
import { authClient } from '../lib/authClient';

type Status = 'loading' | 'error' | 'done';

export default function AllItemsPage() {
  const showMessage = useMessage();
  const { data: session } = authClient.useSession();
  const me = {
    id: session?.user.id ?? '',
    name: session?.user.name ?? '',
    image: session?.user.image ?? undefined,
  };

  const [filters, setFilters] = useState<FeedFilters>(DEFAULT_FILTERS);
  const [items, setItems] = useState<FeedItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [status, setStatus] = useState<Status>('loading');
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [reloadKey, setReloadKey] = useState(0); // "Try again"

  const [showSheet, setShowSheet] = useState(false);
  const [pickedItem, setPickedItem] = useState<FeedItem | null>(null);

  function changeFilters(change: Partial<FeedFilters>) {
    setFilters((old) => {
      const next = { ...old, ...change };
      // Without a location, "Nearest first" is not possible
      if (!next.point && next.sort === 'nearest') next.sort = 'newest';
      return next;
    });
  }

  // Load page 1 when the filters change (the search waits until typing stops)
  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus('loading');
      try {
        const result = await listItems(filters, 1, controller.signal);
        setItems(result.items);
        setHasMore(result.hasMore);
        setPage(1);
        setStatus('done');
      } catch {
        if (!controller.signal.aborted) setStatus('error');
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [filters, reloadKey]);

  async function loadMore() {
    setIsLoadingMore(true);
    try {
      const result = await listItems(filters, page + 1);
      setItems((old) => [...old, ...result.items]);
      setHasMore(result.hasMore);
      setPage(page + 1);
    } catch {
      showMessage({ text: 'Something went wrong. Please try again.', type: 'error' });
    } finally {
      setIsLoadingMore(false);
    }
  }

  // "I picked it up": saved on the server, then the item leaves the feed (with Undo)
  async function confirmPickedUp() {
    if (!pickedItem) return;
    const item = pickedItem;
    setPickedItem(null);
    try {
      await setItemStatus(item.id, 'taken');
    } catch (error) {
      showMessage({ text: (error as Error).message, type: 'error' });
      return;
    }

    const index = items.indexOf(item);
    setItems((old) => old.filter((other) => other.id !== item.id));
    showMessage({
      text: 'Thanks! The item is no longer in the list.',
      onUndo: () => {
        setItemStatus(item.id, 'available')
          .then(() => setItems((old) => [...old.slice(0, index), item, ...old.slice(index)]))
          .catch(() =>
            showMessage({ text: 'Something went wrong. Please try again.', type: 'error' }),
          );
      },
    });
  }

  // A new comment: first on the post (the feed shows the two newest)
  function commentAdded(item: FeedItem, comment: FeedComment) {
    changeItem(item, {
      commentCount: item.commentCount + 1,
      comments: [comment, ...item.comments].slice(0, 2),
    });
  }

  function commentDeleted(item: FeedItem, comment: FeedComment) {
    changeItem(item, {
      commentCount: item.commentCount - 1,
      comments: item.comments.filter((other) => other.id !== comment.id),
    });
  }

  function changeItem(item: FeedItem, change: Partial<FeedItem>) {
    setItems((old) => old.map((other) => (other.id === item.id ? { ...other, ...change } : other)));
  }

  // "2 items within 5 km of Kreuzberg, Berlin"
  const itemCount = `${items.length}${hasMore ? '+' : ''}`;
  const usesDistance = filters.point && filters.km !== 'any';
  const summary =
    `${itemCount} ${items.length === 1 ? 'item' : 'items'}` +
    (usesDistance
      ? ` within ${filters.km} km of ${filters.address}`
      : filters.point
        ? ` near ${filters.address}`
        : '');

  // Mobile: active filters as chips with ✕
  const chips = [
    usesDistance && {
      label: distanceLabel(filters.km),
      remove: () => changeFilters({ km: 'any' }),
    },
    filters.category && { label: filters.category, remove: () => changeFilters({ category: '' }) },
  ].filter((chip) => !!chip);

  const searchField = (idPrefix: string, className = '') => (
    <FormField id={`${idPrefix}-search`} label="Search" className={className}>
      <div className="flex items-center gap-2">
        <SearchIcon className="hidden size-4 shrink-0 text-gray-500 md:block" />
        <input
          id={`${idPrefix}-search`}
          type="search"
          placeholder="e.g. shelf"
          value={filters.q}
          onChange={(event) => changeFilters({ q: event.target.value })}
          className={inputClass}
        />
      </div>
    </FormField>
  );

  return (
    <>
      <PageHeader title="Free items" subtitle="Shared by people near you · newest first" />

      {/* Desktop: filter bar */}
      <div className="mb-4 hidden gap-3 rounded-2xl border border-gray-200 bg-white p-4 md:grid md:grid-cols-[1fr_14rem]">
        {searchField('bar')}
        <CategoryField filters={filters} onChange={changeFilters} idPrefix="bar" />
        <div className="col-span-2 grid grid-cols-[1fr_9rem_10rem] gap-3">
          <MyLocationField filters={filters} onChange={changeFilters} idPrefix="bar" />
          <DistanceSelect filters={filters} onChange={changeFilters} idPrefix="bar" />
          <SortField filters={filters} onChange={changeFilters} idPrefix="bar" />
        </div>
      </div>

      {/* Mobile: search, Filters button and chips */}
      <div className="mb-4 md:hidden">
        <div className="flex items-end gap-3">
          {searchField('mobile', 'flex-1')}
          <button
            type="button"
            onClick={() => setShowSheet(true)}
            className="flex h-12 items-center gap-2 rounded-lg bg-brand px-4 font-semibold text-white"
          >
            <FilterIcon className="size-5" />
            Filters{chips.length > 0 && ` · ${chips.length}`}
          </button>
        </div>
        {chips.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={chip.remove}
                aria-label={`Remove filter ${chip.label}`}
                className="flex items-center gap-1 rounded-full bg-brand-light px-3 py-1.5 font-semibold text-brand"
              >
                {chip.label}
                <CloseIcon className="size-4" />
              </button>
            ))}
          </div>
        )}
      </div>

      {status === 'done' && <p className="mb-3 hidden text-sm text-gray-600 md:block">{summary}</p>}

      {/* States */}
      {status === 'loading' && (
        <p className="py-10 text-center text-gray-600">Loading free items…</p>
      )}
      {status === 'error' && (
        <div className="py-10 text-center">
          <p className="text-gray-700">Something went wrong.</p>
          <button
            type="button"
            onClick={() => setReloadKey((key) => key + 1)}
            className="mt-3 rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
          >
            Try again
          </button>
        </div>
      )}
      {status === 'done' && items.length === 0 && (
        <p className="rounded-2xl border border-gray-200 bg-white p-8 text-center text-gray-600">
          No items match your filters. Try a larger distance or another category.
        </p>
      )}

      {/* The feed */}
      {status === 'done' && (
        <div className="flex flex-col gap-5">
          {items.map((item) => (
            <ItemPost
              key={item.id}
              item={item}
              point={filters.point}
              me={me}
              onPickedUp={() => setPickedItem(item)}
              onCommentAdded={(comment) => commentAdded(item, comment)}
              onCommentDeleted={(comment) => commentDeleted(item, comment)}
            />
          ))}
          {hasMore && (
            <button
              type="button"
              onClick={loadMore}
              disabled={isLoadingMore}
              className="self-center rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold hover:bg-gray-50 disabled:opacity-70"
            >
              {isLoadingMore ? 'Loading…' : 'Load more'}
            </button>
          )}
        </div>
      )}

      <FilterSheet
        open={showSheet}
        filters={filters}
        itemCount={itemCount}
        onChange={changeFilters}
        onReset={() => setFilters(DEFAULT_FILTERS)}
        onClose={() => setShowSheet(false)}
      />

      <ConfirmDialog
        open={!!pickedItem}
        icon="box"
        title="Did you pick up this item?"
        cancelLabel="Cancel"
        confirmLabel="Yes, I took it"
        onCancel={() => setPickedItem(null)}
        onConfirm={() => void confirmPickedUp()}
      >
        {pickedItem && (
          <>
            <div className="mb-4 flex items-center gap-3 rounded-xl bg-page p-3">
              <img src={pickedItem.photos[0]} alt="" className="size-14 rounded-lg object-cover" />
              <div>
                <p className="font-semibold text-ink">{pickedItem.title}</p>
                <p className="text-sm text-gray-500">by {pickedItem.owner?.name ?? 'Unknown'}</p>
              </div>
            </div>
            <p>
              It will disappear from the list, so nobody else goes there for nothing.{' '}
              {pickedItem.owner?.name ?? 'The owner'} gets a message that you took it.
            </p>
          </>
        )}
      </ConfirmDialog>
    </>
  );
}
