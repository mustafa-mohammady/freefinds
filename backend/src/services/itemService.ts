import mongoose, { type PipelineStage } from 'mongoose';
import { deleteImage, thumbnailUrl, uploadImages } from '../config/cloudinary';
import { Item, type ItemDocument } from '../models/Item';
import type { ListFilters } from '../validators/itemValidator';

const PAGE_SIZE = 20;

// "a.b" in a search must not work as a regular expression
function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Available items for the feed, with filters, distance, uploader and comments
export async function findAvailableItems(filters: ListFilters) {
  const { q, category, near, sort, page } = filters;

  // 1. Which items
  const match: Record<string, unknown> = { status: 'available' };
  if (category) match.category = category;
  if (q) {
    const search = new RegExp(escapeRegex(q), 'i');
    match.$or = [{ title: search }, { details: search }];
  }

  // 2. With a location: $geoNear adds "distance" (in meters). It must be the first step.
  const pipeline: PipelineStage[] = near
    ? [
        {
          $geoNear: {
            near: { type: 'Point', coordinates: [near.lng, near.lat] },
            distanceField: 'distance',
            spherical: true,
            query: match,
            ...(near.km && { maxDistance: near.km * 1000 }),
          },
        },
      ]
    : [{ $match: match }];

  // 3. Comments (collection "comments", built in the Comments issue)
  pipeline.push(
    {
      $lookup: {
        from: 'comments',
        let: { itemId: '$_id' },
        pipeline: [
          { $match: { $expr: { $eq: ['$item', '$$itemId'] } } },
          { $sort: { createdAt: -1 } },
          // Who wrote it: only name and picture
          {
            $lookup: {
              from: 'user',
              localField: 'author',
              foreignField: '_id',
              pipeline: [{ $project: { _id: 0, name: 1, image: 1 } }],
              as: 'author',
            },
          },
          {
            $project: { _id: 0, id: '$_id', text: 1, createdAt: 1, author: { $first: '$author' } },
          },
        ],
        as: 'comments',
      },
    },
    {
      $addFields: { commentCount: { $size: '$comments' }, comments: { $slice: ['$comments', 2] } },
    },
  );

  // 4. Order, then one page (one extra item to know if there is more)
  const order: Record<ListFilters['sort'], Record<string, 1 | -1>> = {
    newest: { createdAt: -1 },
    nearest: { distance: 1 },
    comments: { commentCount: -1, createdAt: -1 },
  };
  pipeline.push(
    { $sort: order[sort] },
    { $skip: (page - 1) * PAGE_SIZE },
    { $limit: PAGE_SIZE + 1 },
  );

  // 5. Uploader: only name and picture
  pipeline.push(
    {
      $lookup: {
        from: 'user',
        localField: 'owner',
        foreignField: '_id',
        pipeline: [{ $project: { _id: 0, name: 1, image: 1 } }],
        as: 'owner',
      },
    },
    { $set: { owner: { $first: '$owner' } } },
  );

  const found = await Item.aggregate(pipeline);

  // 6. Only what the feed needs. The exact point (location) is never sent.
  const items = found.slice(0, PAGE_SIZE).map((item) => ({
    id: item._id,
    title: item.title,
    details: item.details,
    category: item.category,
    photos: item.photos.map((photo: { publicId: string }) => thumbnailUrl(photo.publicId)),
    distanceKm: item.distance === undefined ? undefined : Math.round(item.distance / 100) / 10,
    owner: item.owner ?? null,
    createdAt: item.createdAt,
    commentCount: item.commentCount,
    comments: item.comments,
  }));

  return { items, page, hasMore: found.length > PAGE_SIZE };
}

// The logged-in user's own items (available and taken), newest first
export async function findMyItems(userId: string) {
  const items = await Item.find({ owner: userId }).sort({ createdAt: -1 });

  return items.map((item) => ({
    id: item.id,
    title: item.title,
    status: item.status,
    cover: thumbnailUrl(item.photos[0].publicId),
    photoCount: item.photos.length,
    createdAt: item.createdAt,
  }));
}

// One own item with everything the Edit form needs (also the exact point)
export function toEditForm(item: ItemDocument) {
  const [longitude, latitude] = item.location!.coordinates;
  return {
    id: item.id,
    title: item.title,
    category: item.category,
    details: item.details ?? '',
    address: item.address,
    latitude,
    longitude,
    status: item.status,
    photos: item.photos.map((photo) => ({
      publicId: photo.publicId,
      url: thumbnailUrl(photo.publicId),
    })),
  };
}

type Changes = {
  title: string;
  category: string;
  address: string;
  latitude: string;
  longitude: string;
  details?: string;
};

// Save the changes. order: kept photo ids and "new" (see readPhotoOrder).
export async function updateItem(
  item: ItemDocument,
  changes: Changes,
  order: string[],
  newFiles: Express.Multer.File[],
) {
  const uploaded = await uploadImages(newFiles);
  const oldPhotos = item.photos.map((photo) => ({ url: photo.url, publicId: photo.publicId }));

  const photos = order.map((entry) =>
    entry === 'new' ? uploaded.shift()! : oldPhotos.find((photo) => photo.publicId === entry)!,
  );

  item.set({
    title: changes.title,
    category: changes.category,
    details: changes.details,
    address: changes.address,
    location: { type: 'Point', coordinates: [Number(changes.longitude), Number(changes.latitude)] },
    photos,
  });
  await item.save();

  // Only after saving: delete the removed photos in Cloudinary
  const removed = oldPhotos.filter((photo) => !order.includes(photo.publicId));
  await Promise.all(removed.map((photo) => deleteImage(photo.publicId)));
  return item;
}

// Delete the item, its photos and its comments
export async function deleteItem(item: ItemDocument) {
  await mongoose.connection.collection('comments').deleteMany({ item: item._id });
  await item.deleteOne();
  await Promise.all(item.photos.map((photo) => deleteImage(photo.publicId)));
}
