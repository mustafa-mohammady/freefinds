import { useState, type FormEvent } from 'react';
import type { FeedComment } from '../../api/items';
import { timeAgo } from '../../utils/timeAgo';
import Avatar from '../Avatar';
import FormField, { inputClass } from '../FormField';
import { SendIcon } from '../icons';

type CommentAreaProps = {
  itemId: string;
  comments: FeedComment[]; // oldest first
  hiddenCount: number; // comments not loaded in the feed
  myName: string;
  myImage?: string;
  onSend: (text: string) => void;
  showAll?: boolean; // details page: all comments also on phones
  closed?: boolean; // taken item: no new comments
};

// Comments of a post and the "Write a comment" field
export default function CommentArea({
  itemId,
  comments,
  hiddenCount,
  myName,
  myImage,
  onSend,
  showAll: showAllAtStart = false,
  closed = false,
}: CommentAreaProps) {
  const [text, setText] = useState('');
  const [showAll, setShowAll] = useState(showAllAtStart);

  // Phones show only the newest comment until "View more" is pressed
  const hiddenOnPhone = showAll ? 0 : Math.max(comments.length - 1, 0);

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  }

  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4">
      {comments.map((comment, index) => (
        <div key={comment.id} className={index < hiddenOnPhone ? 'hidden md:flex' : 'flex'}>
          <div className="flex gap-2">
            <Avatar
              name={comment.author?.name ?? '?'}
              imageUrl={comment.author?.image}
              className="size-8"
            />
            <div>
              <div className="rounded-xl bg-page px-3 py-2">
                <p className="text-sm font-semibold">{comment.author?.name ?? 'Unknown'}</p>
                <p>{comment.text}</p>
              </div>
              <p className="mt-1 px-1 text-xs text-gray-500">{timeAgo(comment.createdAt, true)}</p>
            </div>
          </div>
        </div>
      ))}

      {hiddenOnPhone > 0 && (
        <button
          type="button"
          onClick={() => setShowAll(true)}
          className="self-start font-semibold text-brand md:hidden"
        >
          View {hiddenOnPhone} more {hiddenOnPhone === 1 ? 'comment' : 'comments'}
        </button>
      )}
      {hiddenCount > 0 && (
        <p className="text-sm text-gray-500">+ {hiddenCount} older on the details page</p>
      )}

      {closed && <p className="text-sm text-gray-500">Comments are closed.</p>}

      <form onSubmit={send} className={closed ? 'hidden' : 'flex items-end gap-2'}>
        <Avatar name={myName} imageUrl={myImage} className="mb-1 hidden size-8 md:flex" />
        <FormField id={`comment-${itemId}`} label="Write a comment" className="flex-1">
          <div className="flex items-center gap-2">
            <input
              id={`comment-${itemId}`}
              type="text"
              maxLength={500}
              placeholder="Is it still available?"
              value={text}
              onChange={(event) => setText(event.target.value)}
              className={inputClass}
            />
            <button
              type="submit"
              aria-label="Send comment"
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white hover:bg-brand-dark"
            >
              <SendIcon className="size-4" />
            </button>
          </div>
        </FormField>
      </form>
    </div>
  );
}
