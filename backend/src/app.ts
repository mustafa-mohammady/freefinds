import express from 'express';
export const app = express();

// Read JSON request bodies (req.body)
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});
