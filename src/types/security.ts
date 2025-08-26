export interface AuditEvent {
  type: string;
  message: string;
  userId?: string;
  metadata?: any;
}