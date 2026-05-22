import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/restaurant/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await prisma.inventoryItem.findMany({
      where: { restaurantId: req.params.restaurantId },
      include: { supplier: true },
      orderBy: { name: 'asc' },
    });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
});

router.get('/alerts/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const items = await prisma.inventoryItem.findMany({
      where: {
        restaurantId: req.params.restaurantId,
        quantity: { lte: prisma.inventoryItem.fields.minQuantity },
      },
      include: { supplier: true },
    });
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await prisma.inventoryItem.create({ data: req.body, include: { supplier: true } });
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await prisma.inventoryItem.update({ where: { id: req.params.id }, data: req.body, include: { supplier: true } });
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.inventoryItem.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Item deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
