import Book from '../models/bookModel.js';
import fs from 'fs';
import path from 'path';

export const createBook = async (req, res, next) => {
  try {
    const { title, author, price, rating, category, description, image } = req.body;

    const book = new Book({
      title,
      author,
      price,
      rating,
      category,
      description,
      image,
    });
    const saved = await book.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
};

export const getBooks = async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (error) {
    next(error);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.image) {
      const filePath = path.join(process.cwd(), 'uploads', path.basename(book.image));
      fs.unlink(filePath, (err) => {
        if (err) {
          console.warn('failed to delete image', err);
        }
      });
    }
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    next(err);
  }
};
