import { Link } from 'react-router';
import type { FeedComment, FeedItem } from '../../api/items';
import { timeAgo } from '../../utils/timeAgo';
import Avatar from '../Avatar';
import { BoxIcon, MapPinIcon, MessageIcon } from '../icons';
import CommentArea from './CommentArea';
import PhotoGrid from './PhotoGrid';

type ItemPostProps = {
  item: FeedItem;
  // The location from the filters, so the details page can show the distance
  point?: { lat: number; lng: number } | null;
  me: { id: string; name: string; image?: string };
  onPickedUp: () => void;
  onCommentAdded: (comment: FeedComment) => void;
  onCommentDeleted: (comment: FeedComment) => void;
};

const chip = 'rounded-full bg-page px-2.5 py-1 text-xs font-semibold text-gray-700';

// One post in the feed (like a Facebook post)
export default function ItemPost({
  item,
  point,
  me,
  onPickedUp,
  onCommentAdded,
  onCommentDeleted,
}: ItemPostProps) {
  const ownerName = item.owner?.name ?? 'Unknown';
  const distance = item.distanceKm !== undefined ? `${item.distanceKm} km away` : '';
  const comments = [...item.comments].reverse(); // oldest first, like a chat

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <header className="flex items-start gap-3 px-5 pt-5">
        <Avatar name={ownerName} imageUrl={item.owner?.image} />
        <div className="flex-1">
          <p className="font-semibold">{ownerName}</p>
          <p className="text-sm text-gray-500">
            {timeAgo(item.createdAt)}
            {distance && <span className="md:hidden"> · {distance}</span>}
          </p>
        </div>
        <div className="flex flex-wrap justify-end gap-1.5">
          {distance && (
            <span className={`${chip} hidden items-center gap-1 md:flex`}>
              <MapPinIcon className="size-3" />
              {distance}
            </span>
          )}
          <span className={`${chip} hidden md:inline`}>{item.category}</span>
          <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-bold text-brand">
            FREE
          </span>
        </div>
      </header>

      <div className="px-5 pt-3 pb-4">
        <h2 className="text-xl font-bold">
          <Link to={`/items/${item.id}`} state={{ point }} className="hover:underline">
            {item.title}
          </Link>
        </h2>
        {item.details && <p className="mt-1 whitespace-pre-line text-gray-700">{item.details}</p>}
      </div>

      <PhotoGrid photos={item.photos} title={item.title} />

      <div className="flex items-center justify-between px-5 py-3">
        <p className="flex items-center gap-2 text-gray-600">
          <MessageIcon className="hidden size-4 md:block" />
          {item.commentCount} {item.commentCount === 1 ? 'comment' : 'comments'}
        </p>
        <button
          type="button"
          onClick={onPickedUp}
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 font-semibold hover:bg-gray-50"
        >
          <BoxIcon className="hidden size-4 text-brand md:block" />I picked it up
        </button>
      </div>

      <CommentArea
        itemId={item.id}
        comments={comments}
        hiddenCount={item.commentCount - item.comments.length}
        me={me}
        onAdded={onCommentAdded}
        onDeleted={onCommentDeleted}
      />
    </article>
  );
}
