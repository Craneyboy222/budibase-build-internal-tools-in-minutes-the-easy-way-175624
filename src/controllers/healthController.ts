import express, { Request, Response } from 'express';

const router = express.Router();

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP' });
});

export default router;
