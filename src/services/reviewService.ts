import { Request, Response, NextFunction } from 'express';
import { Review } from '../models/Review';
import { logger } from '../utils/logger';

class ReviewService {
  async createReview(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, productId, rating, comment } = req.body;
      const review = await Review.create({ userId, productId, rating, comment });
      res.status(201).json(review);
    } catch (error) {
      logger.error('Error creating review:', error);
      next(error);
    }
  }

  async getReview(req: Request, res: Response, next: NextFunction) {
    try {
      const review = await Review.findByPk(req.params.id);
      if (!review) throw new Error('Review not found');
      res.status(200).json(review);
    } catch (error) {
      logger.error('Error fetching review:', error);
      next(error);
    }
  }
}

export const reviewService = new ReviewService();
