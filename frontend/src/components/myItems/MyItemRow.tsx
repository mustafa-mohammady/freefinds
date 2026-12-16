import type { MyItem } from '../../api/items';
import { PencilIcon, TrashIcon } from '../icons';
import { Link } from 'react-router';

type MyItemRowProps = {
  item: MyItem;
  onToggleStatus: () => void;
  onDelete: () => void;
};

const button =
  'flex items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-3 py-2.5 font-semibold';

// "3 Dec 2026"
function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// One own item: photo, title, status chip and the buttons
export default function MyItemRow({ item, onToggleStatus, onDelete }: MyItemRowProps) {
  const isTaken = item.status === 'taken';
  const photos = `${item.photoCount} ${item.photoCount === 1 ? 'photo' : 'photos'}`;

  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 md:flex-row md:items-center md:rounded-none md:border-0 md:border-b md:px-6 md:py-5 md:last:border-b-0">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <img
          src={item.cover}
          alt=""
          className={`size-20 shrink-0 rounded-lg object-cover ${isTaken ? 'opacity-60' : ''}`}
        />
        <div className="min-w-0">
          <h2 className="truncate text-lg font-semibold">{item.title}</h2>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-gray-600">
            <span
              className={`rounded-md px-2 py-0.5 text-sm font-bold ${
                isTaken ? 'bg-gray-100 text-gray-600' : 'bg-brand-light text-brand'
              }`}
            >
              {isTaken ? 'Taken' : 'Available'}
            </span>
            <span className="whitespace-nowrap">
              {photos} · {formatDate(item.createdAt)}
            </span>
          </p>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-3 gap-3 md:flex md:gap-2">
        <button
          type="button"
          onClick={onToggleStatus}
          className={`${button} border-gray-300 text-brand hover:bg-gray-50`}
        >
          <span className="md:hidden">{isTaken ? 'Available' : 'Taken'}</span>
          <span className="hidden md:inline">
            {isTaken ? 'Make available again' : 'Mark as taken'}
          </span>
        </button>
        <Link
          to={`/my-items/${item.id}/edit`}
          className={`${button} border-gray-300 hover:bg-gray-50`}
        >
          <PencilIcon className="hidden size-5 md:block" />
          Edit
        </Link>
        <button
          type="button"
          onClick={onDelete}
          className={`${button} border-red-200 bg-red-50 text-red-700 hover:bg-red-100`}
        >
          <TrashIcon className="hidden size-5 md:block" />
          Delete
        </button>
      </div>
    </li>
  );
}
