export type UserRole = 'admin' | 'editor' | 'viewer';
export type ApiResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};
export type NotificationType = 'info' | 'warning' | 'error';