import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.post('/', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { menuItemId, restaurantId, rating, comment, images } = req.body;
    const review = await prisma.review.create({
      data: { userId: req.user!.id, menuItemId, restaurantId, rating, comment, images: images || [] },
      include: { user: { select: { firstName: true, lastName: true, avatar: true } } },
    });

    if (menuItemId) {
      const stats = await prisma.review.aggregate({
        where: { menuItemId },
        _avg: { rating: true },
        _count: true,
      });
      await prisma.menuItem.update({
        where: { id: menuItemId },
        data: { rating: stats._avg.rating || 0, reviewCount: stats._count },
      });
    }

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
});

router.get('/restaurant/:restaurantId', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { restaurantId: req.params.restaurantId, isApproved: true },
      include: { user: { select: { firstName: true, lastName: true, avatar: true } }, menuItem: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    res.json({ success: true, data: reviews });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/approve', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const review = await prisma.review.update({
      where: { id: req.params.id },
      data: { isApproved: true },
    });
    res.json({ success: true, data: review });
  } catch (error) {
    next(error);
  }
});

export default router;
