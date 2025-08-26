/* Configuration */

import dotenv from 'dotenv';

dotenv.config();

export const config = {
    db: {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        user: process.env.DB_USER || 'admin',
        password: process.env.DB_PASSWORD || 'password',
        database: process.env.DB_NAME || 'enterprise_app'
    },
    auth: {
        jwtSecret: process.env.JWT_SECRET || 'supersecret',
        tokenExpiry: '1h'
    },
    server: {
        port: process.env.PORT || 8080
    }
};