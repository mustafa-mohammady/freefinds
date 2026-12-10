import express from 'express';
export const app = express();

// Do not tell visitors that the server uses Express (security)
app.disable('x-powered-by');

// Read JSON request bodies (req.body)
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});
