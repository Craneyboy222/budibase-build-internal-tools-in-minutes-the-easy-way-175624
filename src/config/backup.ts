export const BackupConfig = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  time: '02:00', // Time in 24-hour format
  retentionPeriod: 30, // Number of days to keep backups
  storageLocation: '/backups/', // Path to backup storage
  encryptionEnabled: true, // Enable encryption for backups
  notificationEmail: 'admin@example.com' // Email for backup notifications
};