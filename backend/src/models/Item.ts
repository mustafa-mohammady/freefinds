import mongoose from 'mongoose';

// How an item is stored (issue #201)

export const CATEGORIES = [
  'Furniture',
  'Books',
  'Clothes',
  'Kitchen',
  'Toys',
  'Electronics',
  'Bikes',
  'Other',
];

const photoSchema = new mongoose.Schema(
  {
    url: { type: String, required: true },
    publicId: { type: String, required: true }, // needed to delete the photo in Cloudinary
  },
  { _id: false },
);

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 80 },
    details: { type: String, trim: true, maxlength: 1000 },
    category: { type: String, required: true, enum: CATEGORIES },

    // 1–5 photos, the first one is the cover
    photos: {
      type: [photoSchema],
      validate: [(photos: unknown[]) => photos.length >= 1 && photos.length <= 5, '1–5 photos'],
    },

    // Pick-up place: address text and a GeoJSON point [longitude, latitude]
    address: { type: String, required: true, trim: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
    },

    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['available', 'taken'], default: 'available' },
    takenBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
    // The exact point is never sent to the browser (only the distance, in later issues)
    toJSON: {
      transform: (_doc, item: Record<string, unknown>) => {
        delete item.location;
        return item;
      },
    },
  },
);

// Find items near a point, nearest first ($near)
itemSchema.index({ location: '2dsphere' });

export const Item = mongoose.model('Item', itemSchema);

// One loaded item (with .save())
export type ItemDocument = ReturnType<(typeof Item)['hydrate']>;
