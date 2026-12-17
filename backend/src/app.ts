import { toNodeHandler } from 'better-auth/node';
import express, { type NextFunction, type Request, type Response } from 'express';
import { auth } from './lib/auth';
import { authRoutes } from './routes/authRoutes';
import { commentRoutes } from './routes/commentRoutes';
import { itemRoutes } from './routes/itemRoutes';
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

// Items
app.use('/api/items', itemRoutes);
app.use('/api/comments', commentRoutes);

// Errors that no route handled (e.g. Cloudinary or database down)
// Express needs all 4 parameters to know this is the error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: Error, req: Request, res: Response, _next: NextFunction) => {
  console.error(error);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
});
