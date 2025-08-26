import express from 'express';
import { createBook, getBooks, deleteBook } from '../controllers/bookController.js';

const router = express.Router();

router.post('/', createBook);
router.get('/', getBooks);
router.delete('/:id', deleteBook);

export default router;
