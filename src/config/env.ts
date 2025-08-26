const dotenv = require('dotenv');
dotenv.config();

export const ENV = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterpriseappbuilder';
export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
export const OAUTH2_PROVIDER_URL = process.env.OAUTH2_PROVIDER_URL || 'https://oauth2provider.com';
export const LOG_LEVEL = process.env.LOG_LEVEL || 'info';