import { Request, Response, NextFunction } from 'express';
import { getAnalyticsData } from '../utils/analytics';

export class AnalyticsService {
  async getUsageStatistics(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await getAnalyticsData();
      res.json(data);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}
