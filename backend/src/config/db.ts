import mongoose from 'mongoose';

// Connects to MongoDB Atlas with the connection string from .env
export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is missing. Add it to backend/.env');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
}
