export const ConnectionPoolConfig = {
  max: 20, // Maximum number of connections
  min: 5, // Minimum number of connections
  idleTimeoutMillis: 30000, // Time before idle connections are closed
  connectionTimeoutMillis: 2000, // Time to wait for a connection
  errorLog: 'error', // Log level for connection errors
  ssl: {
    rejectUnauthorized: true // Ensure SSL certificate is valid
  }
};