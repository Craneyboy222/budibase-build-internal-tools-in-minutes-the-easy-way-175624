import cors from 'cors';

export const corsMiddleware = cors({
  origin: (origin, callback) => {
    if (!origin || process.env.ALLOWED_ORIGINS.split(',').includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
});