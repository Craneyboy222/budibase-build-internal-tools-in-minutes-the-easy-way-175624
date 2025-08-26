import { Request } from 'express';
import { AuditEvent } from '../types/security';

export const logSecurityEvent = (req: Request, event: AuditEvent) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    ipAddress: req.ip,
    userAgent: req.headers['user-agent'],
    event
  };
  console.log(logEntry); // This should be replaced with actual logging mechanism
};