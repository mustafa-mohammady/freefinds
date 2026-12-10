import 'dotenv/config';
import { app } from './app';
import { connectDB } from './config/db';

const PORT = Number(process.env.PORT) || 3002;

// First connect to the database, then start the server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server Running in Port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
