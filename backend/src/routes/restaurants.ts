import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';
import { slugify } from '../utils/helpers';

const router = Router();

router.get('/', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurants = await prisma.restaurant.findMany({
      where: { isActive: true },
      select: {
        id: true, name: true, slug: true, description: true, logo: true,
        coverImage: true, address: true, city: true, phone: true, email: true,
      },
    });
    res.json({ success: true, data: restaurants });
  } catch (error) {
    next(error);
  }
});

router.get('/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { slug: req.params.slug },
      include: {
        categories: { where: { isActive: true }, orderBy: { sortOrder: 'asc' } },
        _count: { select: { menuItems: true, reviews: true } },
      },
    });
    res.json({ success: true, data: restaurant });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, authorize('SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, ...data } = req.body;
    const restaurant = await prisma.restaurant.create({
      data: { ...data, name, slug: slugify(name) },
    });
    res.status(201).json({ success: true, data: restaurant });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurant = await prisma.restaurant.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json({ success: true, data: restaurant });
  } catch (error) {
    next(error);
  }
});

export default router;
