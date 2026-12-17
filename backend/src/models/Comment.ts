import mongoose from 'mongoose';

// A comment under an item (issue #207). Collection: "comments".
const commentSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, minlength: 1, maxlength: 500 },
    item: { type: mongoose.Schema.Types.ObjectId, ref: 'Item', required: true, index: true },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

export const Comment = mongoose.model('Comment', commentSchema);
