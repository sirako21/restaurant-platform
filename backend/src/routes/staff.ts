import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/restaurant/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const staff = await prisma.staff.findMany({
      where: { restaurantId: req.params.restaurantId },
      include: { user: { select: { id: true, email: true, firstName: true, lastName: true, phone: true, avatar: true, role: true, isActive: true, lastLogin: true } } },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
});

router.post('/', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password, firstName, lastName, phone, role, position, salary, restaurantId } = req.body;
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword, firstName, lastName, phone, role, restaurantId },
    });

    const staff = await prisma.staff.create({
      data: { userId: user.id, restaurantId, position, salary },
      include: { user: { select: { id: true, email: true, firstName: true, lastName: true, role: true } } },
    });

    res.status(201).json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
});

router.put('/:id', authenticate, authorize('ADMIN', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { position, salary, isActive } = req.body;
    const staff = await prisma.staff.update({
      where: { id: req.params.id },
      data: { position, salary, isActive },
      include: { user: { select: { id: true, email: true, firstName: true, lastName: true, role: true } } },
    });
    res.json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
});

export default router;
