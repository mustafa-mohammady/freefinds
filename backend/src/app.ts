import { toNodeHandler } from 'better-auth/node';
import express from 'express';
import { auth } from './lib/auth';
import { authRoutes } from './routes/authRoutes';
export const app = express();

// Do not tell visitors that the server uses Express (security)
app.disable('x-powered-by');

// Our login routes: /api/auth/signup, /login, /logout, /me
app.use('/api/auth', authRoutes);

// All other /api/auth/... routes (GitHub login) are handled by Better Auth.
// Must come before express.json(), Better Auth reads the body itself.
app.all('/api/auth/{*any}', toNodeHandler(auth));

// Read JSON request bodies (req.body)
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});
