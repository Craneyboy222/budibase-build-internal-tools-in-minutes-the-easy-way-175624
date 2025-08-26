import { Request, Response, NextFunction } from 'express';
import { getPermissionsForRole } from '../services/auth';

export const authorize = (requiredPermissions: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) return res.status(403).json({ message: 'User not authenticated' });

    const permissions = await getPermissionsForRole(user.role);
    const hasPermission = requiredPermissions.every(permission => permissions.includes(permission));

    if (!hasPermission) return res.status(403).json({ message: 'Access denied' });
    next();
  };
};