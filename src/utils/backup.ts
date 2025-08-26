import { exec } from 'child_process';
import { logError } from './logging';

export function backupDatabase() {
  const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f backup.dump`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Backup Error', error);
      throw error;
    }
    console.log('Backup completed:', stdout);
  });
}

export function restoreDatabase(backupFile: string) {
  const command = `pg_restore -c -d ${process.env.DATABASE_URL} ${backupFile}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logError('Restore Error', error);
      throw error;
    }
    console.log('Restore completed:', stdout);
  });
}
