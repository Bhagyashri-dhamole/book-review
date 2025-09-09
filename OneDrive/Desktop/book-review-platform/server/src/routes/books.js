import express from 'express';
import Book from '../models/Book.js';
import Review from '../models/Review.js';
import mongoose from 'mongoose';

const router = express.Router();

// GET /api/books - list with avg rating
router.get('/', async (req,res,next)=>{
  try {
    const pipeline = [
      {
        $lookup: {
          from: 'reviews',
          localField: '_id',
          foreignField: 'bookId',
          as: 'reviews'
        }
      },
      {
        $addFields: {
          avgRating: { $cond: [ { $gt: [ { $size: "$reviews" }, 0 ] }, { $avg: "$reviews.rating" }, 0 ] },
          reviewCount: { $size: "$reviews" }
        }
      },
      { $project: { reviews: 0 } },
      { $sort: { createdAt: -1 } }
    ];
    const books = await Book.aggregate(pipeline);
    res.json(books);
  } catch (e) { next(e); }
});

// GET /api/books/:id - details + reviews
router.get('/:id', async (req,res,next)=>{
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'Invalid id' });
    const book = await Book.findById(id);
    if (!book) return res.status(404).json({ error: 'Not found' });
    const reviews = await Review.find({ bookId: id }).populate('userId', 'name email').sort({ createdAt: -1 });
    const avg = reviews.length ? reviews.reduce((a,r)=>a+r.rating,0)/reviews.length : 0;
    res.json({ ...book.toObject(), reviews, avgRating: avg, reviewCount: reviews.length });
  } catch (e) { next(e); }
});

export default router;
