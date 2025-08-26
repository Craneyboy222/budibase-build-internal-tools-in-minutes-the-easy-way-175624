import express, { Request, Response, NextFunction } from 'express';
import { ReviewService } from '../services/reviewService';
import { Review } from '../models/review';

const router = express.Router();

// Get all reviews
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reviews = await ReviewService.getAllReviews();
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
});

// Create a new review
router.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const review: Review = req.body;
    const newReview = await ReviewService.createReview(review);
    res.status(201).json(newReview);
  } catch (error) {
    next(error);
  }
});

export default router;
