import { Pool } from 'pg';

class ConnectionPoolService {
  private static instance: Pool;

  private constructor() {}

  static getInstance(): Pool {
    if (!ConnectionPoolService.instance) {
      ConnectionPoolService.instance = new Pool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        max: 20,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 2000,
      });
    }
    return ConnectionPoolService.instance;
  }
}

export default ConnectionPoolService;