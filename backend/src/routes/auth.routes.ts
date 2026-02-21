import { Router, Request, Response, NextFunction } from 'express';
import { User } from '../models/User';
import { signToken } from '../config/jwt';
import { signupSchema, signinSchema } from '../validators/auth.validators';
import { ZodError } from 'zod';

const router = Router();

const validate = (schema: any) => (req: Request, _res: Response, next: NextFunction) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (e) {
    next(e);
  }
};

router.post('/signup', validate(signupSchema), async (req, res, next) => {
  try {
    const { password_confirm, ...data } = req.body;
    data.date_register = new Date(data.date_register);
    
    const user = await User.create({ ...data, password_hash: data.password } as any);
    res.status(201).json({ statusCode: 201, message: 'User created', data: user.toSafeJSON() });
  } catch (e) {
    next(e);
  }
});

router.post('/signin', validate(signinSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.validatePassword(password))) {
      return next({ status: 401, message: 'Invalid credentials' });
    }

    const token = signToken({ userId: user.id, rol: user.rol });
    res.json({
      statusCode: 200,
      message: 'Login successful',
      data: {
        user: user.toSafeJSON(),
        token,
        redirectTo: user.rol === 0 ? '/dashboard' : null
      }
    });
  } catch (e) {
    next(e);
  }
});

export default router;
