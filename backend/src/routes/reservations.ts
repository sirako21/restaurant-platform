import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';

const router = Router();

router.post('/', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { restaurantId, date, time, partySize, note } = req.body;

    const reservation = await prisma.reservation.create({
      data: {
        userId: req.user!.id,
        restaurantId,
        date: new Date(date),
        time,
        partySize,
        note,
      },
      include: { restaurant: true, table: true },
    });

    res.status(201).json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
});

router.get('/my-reservations', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reservations = await prisma.reservation.findMany({
      where: { userId: req.user!.id },
      include: { restaurant: true, table: true },
      orderBy: { date: 'desc' },
    });
    res.json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
});

router.get('/restaurant/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'WAITER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { date, status } = req.query;
    const where: Record<string, unknown> = { restaurantId: req.params.restaurantId };
    if (date) where.date = { gte: new Date(date as string), lt: new Date(new Date(date as string).getTime() + 86400000) };
    if (status) where.status = status;

    const reservations = await prisma.reservation.findMany({
      where,
      include: {
        user: { select: { firstName: true, lastName: true, phone: true, email: true } },
        table: true,
      },
      orderBy: [{ date: 'asc' }, { time: 'asc' }],
    });
    res.json({ success: true, data: reservations });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/status', authenticate, authorize('ADMIN', 'MANAGER', 'WAITER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, tableId } = req.body;
    const reservation = await prisma.reservation.update({
      where: { id: req.params.id },
      data: { status, tableId },
      include: { user: { select: { firstName: true, lastName: true } }, table: true },
    });
    res.json({ success: true, data: reservation });
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const reservation = await prisma.reservation.findUnique({ where: { id: req.params.id } });
    if (!reservation) throw new AppError('Reservation not found', 404);
    if (reservation.userId !== req.user!.id && !['ADMIN', 'MANAGER', 'SUPER_ADMIN'].includes(req.user!.role)) {
      throw new AppError('Not authorized', 403);
    }
    await prisma.reservation.update({ where: { id: req.params.id }, data: { status: 'CANCELLED' } });
    res.json({ success: true, message: 'Reservation cancelled' });
  } catch (error) {
    next(error);
  }
});

export default router;
