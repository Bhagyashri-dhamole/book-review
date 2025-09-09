import express from 'express';
import Review from '../models/Review.js';
import Book from '../models/Book.js';
import { auth } from '../middleware/auth.js';
import mongoose from 'mongoose';

const router = express.Router();

// POST /api/reviews - protected
router.post('/', auth, async (req,res,next)=>{
  try {
    const { bookId, rating, comment } = req.body;
    if (!bookId || !rating) return res.status(400).json({ error: 'bookId and rating required' });
    if (!mongoose.Types.ObjectId.isValid(bookId)) return res.status(400).json({ error: 'Invalid bookId' });
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    const review = await Review.findOneAndUpdate(
      { bookId, userId: req.user.id },
      { $set: { rating, comment: comment || '' } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(review);
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ error: 'Already reviewed' });
    next(e);
  }
});

// GET /api/reviews/:bookId
router.get('/:bookId', async (req,res,next)=>{
  try {
    const { bookId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(bookId)) return res.status(400).json({ error: 'Invalid bookId' });
    const reviews = await Review.find({ bookId }).populate('userId','name email').sort({ createdAt: -1 });
    res.json(reviews);
  } catch (e) { next(e); }
});

export default router;
