import 'dotenv/config';
import { connectDB } from './config/db';

const PORT = Number(process.env.PORT) || 3002;

// First connect to the database, then start the server
connectDB()
  .then(async () => {
    // Load the app after connecting: Better Auth (lib/auth.ts) needs the open connection
    const { app } = await import('./app');

    app.listen(PORT, () => {
      console.log(`Server Running in Port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
