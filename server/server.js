import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Dummy route for now
app.get('/api/products', (req, res) => {
  res.json({ message: "Product catalog will go here." });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
