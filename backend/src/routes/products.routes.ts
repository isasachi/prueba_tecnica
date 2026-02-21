import { Router, Request, Response, NextFunction } from 'express';
import { Product } from '../models/Product';
import { auth, AuthRequest } from '../middlewares/auth';
import { allowRoles } from '../middlewares/role';
import { createProductSchema, patchProductSchema } from '../validators/product.validators';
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

router.get('/', auth, allowRoles(0, 1), async (req: AuthRequest, res, next) => {
  try {
    const products = await Product.findAll();
    res.json({ statusCode: 200, message: 'Success', data: products });
  } catch (e) {
    next(e);
  }
});

router.get('/:id', auth, allowRoles(0, 1), async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return next({ status: 404, message: 'Product not found' });
    res.json({ statusCode: 200, message: 'Success', data: product });
  } catch (e) {
    next(e);
  }
});

router.post('/', auth, allowRoles(0), validate(createProductSchema), async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ statusCode: 201, message: 'Product created', data: product });
  } catch (e) {
    next(e);
  }
});

router.put('/:id', auth, allowRoles(0), validate(createProductSchema), async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return next({ status: 404, message: 'Product not found' });
    await product.update(req.body);
    res.json({ statusCode: 200, message: 'Product updated', data: product });
  } catch (e) {
    next(e);
  }
});

router.patch('/:id', auth, allowRoles(0), validate(patchProductSchema), async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return next({ status: 404, message: 'Product not found' });
    await product.update(req.body);
    res.json({ statusCode: 200, message: 'Product updated', data: product });
  } catch (e) {
    next(e);
  }
});

router.delete('/:id', auth, allowRoles(0), async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return next({ status: 404, message: 'Product not found' });
    await product.destroy();
    res.json({ statusCode: 200, message: 'Product deleted' });
  } catch (e) {
    next(e);
  }
});

export default router;
