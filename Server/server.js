import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from './routes/auth.js';

const app = express();

// === Configuration ===
const PORT = 5000;
const MONGO_URI = 'mongodb+srv://ec022434:VCQ1KykaaubOoENV@cluster82.x5mqvwy.mongodb.net/'; // Replace with your local/Atlas URI

// === Middleware ===
app.use(cors());
app.use(express.json());

// === Routes ===
app.use('/api/auth', authRoutes);

// === MongoDB Connection ===
mongoose.connect(MONGO_URI)
.then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});
