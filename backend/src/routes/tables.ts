import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/restaurant/:restaurantId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tables = await prisma.restaurantTable.findMany({
      where: { restaurantId: req.params.restaurantId, isActive: true },
      orderBy: { number: 'asc' },
    });
    res.json({ success: true, data: tables });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const table = await prisma.restaurantTable.create({ data: req.body });
    res.status(201).json({ success: true, data: table });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/status', authenticate, authorize('ADMIN', 'MANAGER', 'WAITER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const table = await prisma.restaurantTable.update({ where: { id: req.params.id }, data: { status: req.body.status } });
    res.json({ success: true, data: table });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.restaurantTable.update({ where: { id: req.params.id }, data: { isActive: false } });
    res.json({ success: true, message: 'Table removed' });
  } catch (error) {
    next(error);
  }
});

export default router;
