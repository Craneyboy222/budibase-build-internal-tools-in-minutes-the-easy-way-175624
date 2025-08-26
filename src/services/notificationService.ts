import { Server } from 'socket.io';
import { logger } from '../utils/logger';

class NotificationService {
  private io: Server;

  constructor(io: Server) {
    this.io = io;
  }

  sendNotification(event: string, data: any) {
    try {
      this.io.emit(event, data);
      logger.info(`Notification sent: ${event}`);
    } catch (error) {
      logger.error('Error sending notification:', error);
    }
  }
}

export const notificationService = (io: Server) => new NotificationService(io);
