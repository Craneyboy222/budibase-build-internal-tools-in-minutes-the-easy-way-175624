import { exec } from 'child_process';
import path from 'path';

class BackupService {
  async backup() {
    const backupPath = path.resolve(__dirname, '../../backups');
    const command = `pg_dump -h ${process.env.DB_HOST} -U ${process.env.DB_USER} -F c -b -v -f ${backupPath}/backup_$(date +"%Y%m%d%H%M%S").dump ${process.env.DB_NAME}`;

    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error', error);
        throw new Error('Database backup failed');
      }
      console.log('Backup completed', stdout);
    });
  }
}

export default new BackupService();