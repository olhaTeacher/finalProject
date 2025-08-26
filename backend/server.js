import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import bookRouter from './routes/bookRoute.js';

const app = express();
const port = 4000;

app.use(cors());
app.use(express.json());

app.use('/uploads', express.static('uploads'));

connectDB();

app.use('/api/books', bookRouter);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
