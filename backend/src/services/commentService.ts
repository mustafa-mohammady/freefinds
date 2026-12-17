import { Comment } from '../models/Comment';
import '../models/User'; // needed for populate('author')

type Author = { _id: unknown; name: string; image?: string };

// The same shape as the comments in the feed and on the details page
function toJSON(comment: InstanceType<typeof Comment>) {
  const author = comment.author as unknown as Author | null;
  return {
    id: comment.id,
    text: comment.text,
    createdAt: comment.createdAt,
    authorId: author ? String(author._id) : null,
    author: author ? { name: author.name, image: author.image } : undefined,
  };
}

// All comments of an item, oldest first
export async function findComments(itemId: string) {
  const comments = await Comment.find({ item: itemId })
    .sort({ createdAt: 1 })
    .populate('author', 'name image');
  return comments.map(toJSON);
}

export async function createComment(itemId: string, userId: string, text: string) {
  const comment = await Comment.create({ item: itemId, author: userId, text });
  await comment.populate('author', 'name image');
  return toJSON(comment);
}
