import { Router } from 'express';
import { auth, AuthRequest } from '../middlewares/auth';
import { allowRoles } from '../middlewares/role';
import { User } from '../models/User';

const router = Router();

router.get('/', auth, allowRoles(0), (req: AuthRequest, res) => {
  res.json({
    statusCode: 200,
    message: 'Welcome, admin',
    data: { userId: req.user!.userId, rol: req.user!.rol }
  });
});

router.get('/users', auth, allowRoles(0), async (req: AuthRequest, res, next) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'name', 'lastname', 'email', 'phone', 'document', 'country', 'date_register', 'gender', 'rol', 'createdAt', 'updatedAt']
    });
    res.json({ statusCode: 200, message: 'Success', data: users.map(u => u.toSafeJSON()) });
  } catch (e) {
    next(e);
  }
});

export default router;
