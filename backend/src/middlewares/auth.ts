import { Request, Response, NextFunction } from 'express';
import { verifyToken, JwtPayload } from '../config/jwt';

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export const auth = (req: Request, _res: Response, next: NextFunction) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return next({ status: 401, message: 'No token provided' });
  }
  
  const token = header.split(' ')[1];
  try {
    (req as AuthRequest).user = verifyToken(token);
    next();
  } catch {
    next({ status: 401, message: 'Invalid or expired token' });
  }
};
