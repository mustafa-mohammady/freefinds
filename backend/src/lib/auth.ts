import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import mongoose from 'mongoose';

// Better Auth saves users and sessions in our MongoDB database.
// It uses the connection from config/db.ts, so connectDB() must run before this file loads.
const client = mongoose.connection.getClient();

export const auth = betterAuth({
  database: mongodbAdapter(client.db(), { client }),

  // Log in with GitHub (keys from backend/.env)
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    },
  },
});
