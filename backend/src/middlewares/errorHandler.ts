import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { UniqueConstraintError } from 'sequelize';

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      statusCode: 400,
      message: 'Validation error',
      details: err.errors.map(e => ({ field: e.path.join('.'), message: e.message }))
    });
  }

  if (err instanceof UniqueConstraintError) {
    return res.status(409).json({
      statusCode: 409,
      message: 'Email already exists'
    });
  }

  const status = err.status || 500;
  res.status(status).json({
    statusCode: status,
    message: err.message || 'Internal server error',
    details: err.details
  });
};
