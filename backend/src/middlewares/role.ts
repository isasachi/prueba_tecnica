import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth';

export const allowRoles = (...roles: number[]) => {
  return (req: AuthRequest, _res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.rol)) {
      return next({ status: 403, message: 'Forbidden: insufficient permissions' });
    }
    next();
  };
};
