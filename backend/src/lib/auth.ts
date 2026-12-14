import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { APIError } from 'better-auth/api';
import { jwt, username } from 'better-auth/plugins';
import mongoose from 'mongoose';

// Better Auth saves users and sessions in our MongoDB database.
// It uses the connection from config/db.ts, so connectDB() must run before this file loads.
const client = mongoose.connection.getClient();
const users = mongoose.connection.collection('user');

// ---------- The user (issue #188) ----------
// Better Auth gives:  name, email, image (profile picture), createdAt, updatedAt
// Username plugin:    username
// Our own fields:     homeAddress, homeLatitude, homeLongitude
// The password hash and the GitHub id are NOT on the user. Better Auth keeps them in
// the "account" collection, so they are never sent to the browser.

const USERNAME_PATTERN = /^[a-zA-Z0-9_]+$/; // letters, numbers, _

function checkName(name: unknown) {
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 50) {
    throw new APIError('BAD_REQUEST', { message: 'Name must be 2–50 characters' });
  }
}

// GitHub users get a username from their GitHub name, e.g. "Ali-K" -> "ali_k".
// If it is taken, numbers are added: "ali_k42".
async function makeUniqueUsername(wish: string) {
  let base = wish
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '_')
    .slice(0, 25);
  if (base.length < 3) {
    base = `${base}user`;
  }

  let candidate = base;
  while (await users.findOne({ username: candidate })) {
    candidate = `${base}${Math.floor(Math.random() * 10000)}`;
  }
  return candidate;
}

export const auth = betterAuth({
  database: mongodbAdapter(client.db(), { client }),

  // Sign up and log in with email/username + password.
  // No automatic login after sign up: the Sign up page sends the user to the Login page.
  emailAndPassword: { enabled: true, autoSignIn: false },

  // Log in with GitHub (keys from backend/.env)
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      // Use the GitHub login name as the wish for the username
      mapProfileToUser: (profile) => ({ username: profile.login }),
    },
  },

  user: {
    additionalFields: {
      homeAddress: { type: 'string', required: false },
      homeLatitude: { type: 'number', required: false },
      homeLongitude: { type: 'number', required: false },
    },
  },

  plugins: [
    // Log in with username: POST /api/auth/sign-in/username
    username({
      minUsernameLength: 3,
      maxUsernameLength: 30,
      usernameValidator: (value) => USERNAME_PATTERN.test(value),
    }),
    // A JWT for the logged-in user: GET /api/auth/token
    jwt(),
  ],

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          checkName(user.name);
          const wish = (user as { username?: string }).username || user.email.split('@')[0];
          return { data: { ...user, username: await makeUniqueUsername(wish) } };
        },
      },
      update: {
        before: async (data) => {
          if ('username' in data) {
            throw new APIError('BAD_REQUEST', { message: 'Username cannot be changed' });
          }
          if ('name' in data) {
            checkName(data.name);
          }
          return { data };
        },
      },
    },
  },
});
