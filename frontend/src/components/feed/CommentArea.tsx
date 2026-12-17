import { useState, type FormEvent } from 'react';
import { addComment, deleteComment } from '../../api/comments';
import type { FeedComment } from '../../api/items';
import { timeAgo } from '../../utils/timeAgo';
import Avatar from '../Avatar';
import ConfirmDialog from '../ConfirmDialog';
import FormField, { inputClass } from '../FormField';
import { DotsIcon, SendIcon } from '../icons';
import { useMessage } from '../messages/messageContext';

type Me = { id: string; name: string; image?: string };

type CommentAreaProps = {
  itemId: string;
  comments: FeedComment[]; // oldest first
  hiddenCount: number; // comments not loaded in the feed
  me: Me;
  isItemOwner?: boolean; // the owner may delete every comment on the item
  showAll?: boolean; // details page: all comments also on phones
  closed?: boolean; // taken item: no new comments
  onAdded: (comment: FeedComment) => void;
  onDeleted: (comment: FeedComment) => void;
};

// Comments of an item and the "Write a comment" field (feed and details page)
export default function CommentArea({
  itemId,
  comments,
  hiddenCount,
  me,
  isItemOwner = false,
  showAll: showAllAtStart = false,
  closed = false,
  onAdded,
  onDeleted,
}: CommentAreaProps) {
  const showMessage = useMessage();
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showAll, setShowAll] = useState(showAllAtStart);
  const [menuFor, setMenuFor] = useState<string | null>(null); // comment with the open menu
  const [toDelete, setToDelete] = useState<FeedComment | null>(null);

  // Phones show only the newest comment until "View more" is pressed
  const hiddenOnPhone = showAll ? 0 : Math.max(comments.length - 1, 0);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!text.trim() || isSending) return;

    setIsSending(true);
    try {
      onAdded(await addComment(itemId, text.trim()));
      setText('');
    } catch (error) {
      // The text stays in the field, so it can be sent again
      showMessage({ text: (error as Error).message, type: 'error' });
    } finally {
      setIsSending(false);
    }
  }

  async function remove(comment: FeedComment) {
    setToDelete(null);
    try {
      await deleteComment(comment.id);
      onDeleted(comment);
      showMessage({ text: 'Comment deleted' });
    } catch (error) {
      showMessage({ text: (error as Error).message, type: 'error' });
    }
  }

  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4">
      {comments.map((comment, index) => {
        const canDelete = comment.authorId === me.id || isItemOwner;
        return (
          <div key={comment.id} className={index < hiddenOnPhone ? 'hidden md:flex' : 'flex'}>
            <div className="flex gap-2">
              <Avatar
                name={comment.author?.name ?? '?'}
                imageUrl={comment.author?.image}
                className="size-8"
              />
              <div>
                <div className="flex items-start gap-1">
                  <div className="rounded-xl bg-page px-3 py-2">
                    <p className="text-sm font-semibold">{comment.author?.name ?? 'Unknown'}</p>
                    <p className="break-words whitespace-pre-line">{comment.text}</p>
                  </div>

                  {/* Small menu on own comments (and for the item owner) */}
                  {canDelete && (
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setMenuFor(menuFor === comment.id ? null : comment.id)}
                        aria-label="Comment options"
                        aria-expanded={menuFor === comment.id}
                        className="flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-page"
                      >
                        <DotsIcon className="size-5" />
                      </button>
                      {menuFor === comment.id && (
                        <button
                          type="button"
                          onClick={() => {
                            setMenuFor(null);
                            setToDelete(comment);
                          }}
                          className="absolute top-9 left-0 z-10 rounded-lg border border-gray-200 bg-white px-4 py-2 font-semibold whitespace-nowrap text-red-700 shadow-lg hover:bg-red-50"
                        >
                          Delete comment
                        </button>
                      )}
                    </div>
                  )}
                </div>
                <p className="mt-1 px-1 text-xs text-gray-500">
                  {timeAgo(comment.createdAt, true)}
                </p>
              </div>
            </div>
          </div>
        );
      })}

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
        <Avatar name={me.name} imageUrl={me.image} className="mb-1 hidden size-8 md:flex" />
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
              disabled={!text.trim() || isSending}
              className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white hover:bg-brand-dark disabled:opacity-50"
            >
              <SendIcon className="size-4" />
            </button>
          </div>
        </FormField>
      </form>

      <ConfirmDialog
        open={!!toDelete}
        icon="delete"
        title="Delete this comment?"
        confirmLabel="Delete"
        confirmStyle="red"
        onCancel={() => setToDelete(null)}
        onConfirm={() => toDelete && void remove(toDelete)}
      >
        It will be removed for everyone.
      </ConfirmDialog>
    </div>
  );
}
