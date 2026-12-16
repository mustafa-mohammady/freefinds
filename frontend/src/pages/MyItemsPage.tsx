import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { deleteItem, listMyItems, setItemStatus, type MyItem } from '../api/items';
import ConfirmDialog from '../components/ConfirmDialog';
import { PlusCircleIcon } from '../components/icons';
import { useMessage } from '../components/messages/messageContext';
import MyItemRow from '../components/myItems/MyItemRow';
import PageHeader from '../components/PageHeader';

type Status = 'loading' | 'error' | 'done';

const ERROR = 'Something went wrong. Please try again.';

export default function MyItemsPage() {
  const showMessage = useMessage();
  const [items, setItems] = useState<MyItem[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [toDelete, setToDelete] = useState<MyItem | null>(null);
  const [toMarkTaken, setToMarkTaken] = useState<MyItem | null>(null);

  function fetchItems() {
    listMyItems()
      .then((list) => {
        setItems(list);
        setStatus('done');
      })
      .catch(() => setStatus('error'));
  }

  useEffect(fetchItems, []);

  function load() {
    setStatus('loading');
    fetchItems();
  }

  function replace(changed: MyItem) {
    setItems((old) => old.map((item) => (item.id === changed.id ? changed : item)));
  }

  async function changeStatus(item: MyItem, newStatus: MyItem['status']) {
    try {
      await setItemStatus(item.id, newStatus);
      replace({ ...item, status: newStatus });
      return true;
    } catch {
      showMessage({ text: ERROR, type: 'error' });
      return false;
    }
  }

  async function markTaken(item: MyItem) {
    setToMarkTaken(null);
    if (await changeStatus(item, 'taken')) {
      showMessage({
        text: 'Thanks! The item is no longer in the list.',
        onUndo: () => void changeStatus(item, 'available'),
      });
    }
  }

  async function makeAvailable(item: MyItem) {
    if (await changeStatus(item, 'available')) {
      showMessage({ text: 'The item is in the list again.' });
    }
  }

  // The item disappears at once, but is only deleted after 5 seconds (time for "Undo")
  function remove(item: MyItem) {
    setToDelete(null);
    setItems((old) => old.filter((other) => other.id !== item.id));

    const timer = setTimeout(() => {
      deleteItem(item.id).catch(() => {
        showMessage({ text: ERROR, type: 'error' });
        load();
      });
    }, 5000);

    showMessage({
      text: 'Item deleted',
      onUndo: () => {
        clearTimeout(timer);
        load();
      },
    });
  }

  const addButton = (
    <Link
      to="/add"
      className="flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark"
    >
      <PlusCircleIcon className="size-5" />
      Add item
    </Link>
  );

  return (
    <>
      <PageHeader
        title="My items"
        subtitle="Items you have uploaded. Keep them up to date."
        action={<div className="hidden md:block">{addButton}</div>}
      />

      {status === 'loading' && <p className="text-gray-600">Loading your items…</p>}

      {status === 'error' && (
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <p className="text-gray-700">{ERROR}</p>
          <button
            type="button"
            onClick={load}
            className="mt-3 font-semibold text-brand hover:underline"
          >
            Try again
          </button>
        </div>
      )}

      {status === 'done' && items.length === 0 && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white p-10 text-center">
          <p className="text-gray-700">You haven't uploaded anything yet.</p>
          {addButton}
        </div>
      )}

      {status === 'done' && items.length > 0 && (
        <ul className="flex flex-col gap-4 md:gap-0 md:overflow-hidden md:rounded-2xl md:border md:border-gray-200 md:bg-white">
          {items.map((item) => (
            <MyItemRow
              key={item.id}
              item={item}
              onToggleStatus={() =>
                item.status === 'taken' ? void makeAvailable(item) : setToMarkTaken(item)
              }
              onDelete={() => setToDelete(item)}
            />
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={!!toDelete}
        icon="delete"
        title="Delete this item?"
        confirmLabel="Delete item"
        confirmStyle="red"
        onCancel={() => setToDelete(null)}
        onConfirm={() => toDelete && remove(toDelete)}
      >
        {toDelete && (
          <>
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-page p-2">
              <img src={toDelete.cover} alt="" className="size-12 rounded-md object-cover" />
              <span className="font-semibold text-ink">{toDelete.title}</span>
            </div>
            The item and its {toDelete.photoCount} {toDelete.photoCount === 1 ? 'photo' : 'photos'}{' '}
            will be removed for everyone. This cannot be undone.
          </>
        )}
      </ConfirmDialog>

      <ConfirmDialog
        open={!!toMarkTaken}
        icon="box"
        title="Has someone taken it?"
        confirmLabel="Yes, it's taken"
        onCancel={() => setToMarkTaken(null)}
        onConfirm={() => toMarkTaken && void markTaken(toMarkTaken)}
      >
        It will no longer be shown in the list. You can make it available again later.
      </ConfirmDialog>
    </>
  );
}
