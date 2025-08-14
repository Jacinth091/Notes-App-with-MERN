import dotenv from 'dotenv';
import express from 'express';
import { connectDB } from './config/db.js';
import notes from './routes/notes.js';

dotenv.config();
const PORT = process.env.PORT || 5001;
const app = express();

connectDB();
app.use('/api/notes', notes)


app.listen(PORT, () => {
  console.log("Server started on port:", PORT);
})