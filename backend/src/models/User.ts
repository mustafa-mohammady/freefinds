import mongoose from 'mongoose';

// How a user is stored (issue #188).
// Better Auth creates and updates users (lib/auth.ts). This model describes the same
// "user" collection, so other features (items, profile) can read users with Mongoose.
//
// The password hash and the GitHub id are not here: Better Auth keeps them in the
// "account" collection, so they are never sent to the browser.
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 50 },
    username: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 30,
      match: /^[a-z0-9_]+$/, // letters, numbers, _
      immutable: true, // cannot be changed
    },
    email: { type: String, required: true, trim: true, lowercase: true },
    emailVerified: { type: Boolean, default: false },

    // Profile picture (Cloudinary link)
    image: { type: String },

    // Home location
    homeAddress: { type: String, trim: true },
    homeLatitude: { type: Number, min: -90, max: 90 },
    homeLongitude: { type: Number, min: -180, max: 180 },
  },
  {
    collection: 'user', // the collection Better Auth uses
    timestamps: true, // createdAt, updatedAt
    autoIndex: false, // Better Auth already makes email and username unique
  },
);

export const User = mongoose.model('User', userSchema);
