export const EventConfig = {
  logLevel: 'info', // Options: 'info', 'debug', 'warn', 'error'
  maxListeners: 10, // Maximum number of event listeners
  notificationTypes: ['info', 'warning', 'error'],
  errorHandling: {
    retryAttempts: 3, // Number of retry attempts for failed events
    backoffStrategy: 'exponential' // Backoff strategy for retries
  }
};