import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import {
  deleteItem,
  getItem,
  setItemStatus,
  type FeedComment,
  type ItemDetails,
} from '../api/items';
import Avatar from '../components/Avatar';
import ConfirmDialog from '../components/ConfirmDialog';
import Gallery from '../components/details/Gallery';
import CommentArea from '../components/feed/CommentArea';
import { ArrowLeftIcon, CheckIcon, MapPinIcon, PencilIcon, TrashIcon } from '../components/icons';
import { useMessage } from '../components/messages/messageContext';
import { authClient } from '../lib/authClient';
import { timeAgo } from '../utils/timeAgo';

type Dialog = 'delete' | 'taken' | 'pickedUp' | null;

const ERROR = 'Something went wrong. Please try again.';
const chip = 'rounded-full bg-page px-3 py-1 text-sm font-semibold text-gray-700';
const bigButton =
  'flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold';

export default function ItemDetailsPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const showMessage = useMessage();
  const { data: session } = authClient.useSession();
  // The feed sends the user's location along, for the distance
  const point = (useLocation().state as { point?: { lat: number; lng: number } } | null)?.point;

  const [item, setItem] = useState<ItemDetails | null>(null);
  const [error, setError] = useState('');
  const [dialog, setDialog] = useState<Dialog>(null);

  useEffect(() => {
    getItem(id, point)
      .then(setItem)
      .catch((loadError: Error) => setError(loadError.message));
  }, [id, point]);

  if (error) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
        <p className="text-lg text-gray-700">{error}.</p>
        <Link to="/" className="mt-4 inline-block font-semibold text-brand hover:underline">
          Back to all items
        </Link>
      </div>
    );
  }
  if (!item) return <p className="text-gray-600">Loading…</p>;

  const isTaken = item.status === 'taken';
  const ownerName = item.owner?.name ?? 'Unknown';
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${item.directions.lat},${item.directions.lng}`;

  async function changeStatus(status: ItemDetails['status']) {
    try {
      await setItemStatus(item!.id, status);
      setItem({ ...item!, status });
      return true;
    } catch {
      showMessage({ text: ERROR, type: 'error' });
      return false;
    }
  }

  async function markTaken() {
    setDialog(null);
    if (await changeStatus('taken')) {
      showMessage({
        text: 'Thanks! The item is no longer in the list.',
        onUndo: () => void changeStatus('available'),
      });
    }
  }

  async function remove() {
    setDialog(null);
    try {
      await deleteItem(item!.id);
      showMessage({ text: 'Item deleted' });
      navigate('/my-items');
    } catch {
      showMessage({ text: ERROR, type: 'error' });
    }
  }

  // TODO (Taken API, issue #208): save "I picked it up" on the server
  function pickedUp() {
    setDialog(null);
    showMessage({ text: 'Thanks! The item is no longer in the list.' });
    navigate('/');
  }

  function commentAdded(comment: FeedComment) {
    setItem({
      ...item!,
      commentCount: item!.commentCount + 1,
      comments: [comment, ...item!.comments],
    });
  }

  function commentDeleted(comment: FeedComment) {
    setItem({
      ...item!,
      commentCount: item!.commentCount - 1,
      comments: item!.comments.filter((other) => other.id !== comment.id),
    });
  }

  return (
    <>
      <Link
        to="/"
        className="mb-6 hidden items-center gap-2 font-semibold text-brand hover:underline md:inline-flex"
      >
        <ArrowLeftIcon className="size-5" />
        Back to all items
      </Link>

      <div className="flex flex-col gap-6 md:grid md:grid-cols-[minmax(0,1fr)_24rem] md:items-start md:gap-8">
        {/* Photos. Mobile: full width at the very top, with a round back button. */}
        <div className="relative -mx-4 -mt-8 sm:-mx-6 md:m-0">
          <Gallery photos={item.photos} title={item.title} />
          <Link
            to="/"
            aria-label="Back to all items"
            className="absolute top-4 left-4 flex size-11 items-center justify-center rounded-full bg-white shadow md:hidden"
          >
            <ArrowLeftIcon className="size-5" />
          </Link>
        </div>

        {/* Information and buttons */}
        <section className="flex flex-col gap-5 md:rounded-2xl md:border md:border-gray-200 md:bg-white md:p-8">
          {isTaken && (
            <p className="rounded-lg bg-gray-100 px-4 py-3 font-semibold text-gray-700">
              This item has been taken
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            {item.distanceKm !== undefined && (
              <span className={`${chip} flex items-center gap-1`}>
                <MapPinIcon className="size-3.5" />
                {item.distanceKm} km away
              </span>
            )}
            <span className={chip}>{item.category}</span>
            <span className="rounded-full bg-brand-light px-3 py-1 text-sm font-bold text-brand">
              FREE
            </span>
          </div>

          <h1 className="text-3xl font-bold md:text-4xl">{item.title}</h1>

          <div className="flex items-center gap-3 md:border-b md:border-gray-200 md:pb-5">
            <Avatar name={ownerName} imageUrl={item.owner?.image} className="size-12" />
            <div>
              <p className="font-semibold">{ownerName}</p>
              <p className="text-gray-500">Uploaded {timeAgo(item.createdAt)}</p>
            </div>
          </div>

          {item.details && (
            <div className="md:border-b md:border-gray-200 md:pb-5">
              <h2 className="mb-2 hidden text-sm font-bold tracking-wide text-gray-600 uppercase md:block">
                Details
              </h2>
              <p className="text-lg whitespace-pre-line">{item.details}</p>
            </div>
          )}

          {item.isOwner ? (
            <>
              <p className="text-sm text-gray-600">
                This is your item. When someone has taken it, mark it as taken so it leaves the
                list.
              </p>
              {isTaken ? (
                <button
                  type="button"
                  onClick={() => void changeStatus('available')}
                  className={`${bigButton} border border-gray-300 text-brand hover:bg-gray-50`}
                >
                  Make available again
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setDialog('taken')}
                  className={`${bigButton} bg-brand text-white hover:bg-brand-dark`}
                >
                  <CheckIcon className="size-5" />
                  Mark as taken
                </button>
              )}
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to={`/my-items/${item.id}/edit`}
                  className={`${bigButton} border border-gray-300 hover:bg-gray-50`}
                >
                  <PencilIcon className="size-5" />
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setDialog('delete')}
                  className={`${bigButton} border border-red-200 bg-red-50 text-red-700 hover:bg-red-100`}
                >
                  <TrashIcon className="size-5" />
                  Delete
                </button>
              </div>
            </>
          ) : (
            !isTaken && (
              <>
                <button
                  type="button"
                  onClick={() => setDialog('pickedUp')}
                  className={`${bigButton} bg-brand text-white hover:bg-brand-dark`}
                >
                  I picked it up
                </button>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${bigButton} border border-gray-300 bg-white hover:bg-gray-50`}
                >
                  Directions
                </a>
              </>
            )
          )}
        </section>

        {/* Comments. Desktop: under the photos. */}
        <section className="-mx-4 sm:-mx-6 md:col-start-1 md:mx-0 md:overflow-hidden md:rounded-2xl md:border md:border-gray-200 md:bg-white md:pt-5">
          <h2 className="px-5 text-xl font-bold">
            {item.commentCount} {item.commentCount === 1 ? 'comment' : 'comments'}
          </h2>
          <CommentArea
            itemId={item.id}
            comments={[...item.comments].reverse()}
            hiddenCount={0}
            me={{
              id: session?.user.id ?? '',
              name: session?.user.name ?? '',
              image: session?.user.image ?? undefined,
            }}
            isItemOwner={item.isOwner}
            onAdded={commentAdded}
            onDeleted={commentDeleted}
            showAll
            closed={isTaken}
          />
        </section>
      </div>

      <ConfirmDialog
        open={dialog === 'delete'}
        icon="delete"
        title="Delete this item?"
        confirmLabel="Delete item"
        confirmStyle="red"
        onCancel={() => setDialog(null)}
        onConfirm={() => void remove()}
      >
        The item, its {item.photos.length} {item.photos.length === 1 ? 'photo' : 'photos'} and{' '}
        {item.commentCount} {item.commentCount === 1 ? 'comment' : 'comments'} will be removed for
        everyone. This cannot be undone.
      </ConfirmDialog>

      <ConfirmDialog
        open={dialog === 'taken'}
        icon="box"
        title="Has someone taken it?"
        confirmLabel="Yes, it's taken"
        onCancel={() => setDialog(null)}
        onConfirm={() => void markTaken()}
      >
        It will no longer be shown in the list. You can make it available again later.
      </ConfirmDialog>

      <ConfirmDialog
        open={dialog === 'pickedUp'}
        icon="check"
        title="Did you pick up this item?"
        confirmLabel="Yes, I took it"
        onCancel={() => setDialog(null)}
        onConfirm={pickedUp}
      >
        {ownerName} gets a message that you took it.
      </ConfirmDialog>
    </>
  );
}
