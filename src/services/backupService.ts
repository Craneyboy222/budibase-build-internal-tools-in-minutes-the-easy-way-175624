import { scheduleJob } from 'node-schedule';
import { backupDatabase } from '../utils/backup';

export class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  scheduleBackup() {
    scheduleJob('0 0 * * *', async () => {
      try {
        await backupDatabase();
        console.log('Database backup completed successfully.');
      } catch (error) {
        console.error('Error during database backup:', error);
      }
    });
  }
}
