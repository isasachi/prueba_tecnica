import jwt from 'jsonwebtoken';
import { env } from './env';

export interface JwtPayload {
  userId: number;
  rol: number;
}

export const signToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.jwt.secret, { expiresIn: String(env.jwt.expiresIn) } as jwt.SignOptions);
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.jwt.secret) as JwtPayload;
};
