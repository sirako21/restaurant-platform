import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { generateOrderNumber } from '../utils/helpers';

const router = Router();

// Create order
router.post('/', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { items, type, tableId, deliveryAddress, note, couponCode, restaurantId } = req.body;

    if (!items || items.length === 0) throw new AppError('Order must have items', 400);

    let discount = 0;
    let couponId: string | undefined;

    if (couponCode) {
      const coupon = await prisma.coupon.findFirst({
        where: { code: couponCode, restaurantId, isActive: true, validUntil: { gte: new Date() } },
      });
      if (coupon) {
        couponId = coupon.id;
        discount = coupon.discountType === 'percentage'
          ? (items.reduce((sum: number, i: { totalPrice: number }) => sum + i.totalPrice, 0) * coupon.value) / 100
          : coupon.value;
        if (coupon.maxDiscount && discount > coupon.maxDiscount) discount = coupon.maxDiscount;
      }
    }

    const subtotal = items.reduce((sum: number, i: { totalPrice: number }) => sum + i.totalPrice, 0);
    const tax = Math.round(subtotal * 0.15 * 100) / 100;
    const deliveryFee = type === 'DELIVERY' ? 50 : 0;
    const total = subtotal + tax + deliveryFee - discount;

    const order = await prisma.order.create({
      data: {
        orderNumber: generateOrderNumber(),
        userId: req.user!.id,
        restaurantId,
        type,
        subtotal,
        tax,
        deliveryFee,
        discount,
        total,
        note,
        tableId,
        deliveryAddress,
        couponId,
        items: {
          create: items.map((item: { menuItemId: string; variantId?: string; quantity: number; unitPrice: number; totalPrice: number; note?: string }) => ({
            menuItemId: item.menuItemId,
            variantId: item.variantId,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
            note: item.note,
          })),
        },
      },
      include: { items: { include: { menuItem: true, variant: true } }, payment: true },
    });

    // Create notification for restaurant
    await prisma.notification.create({
      data: {
        userId: req.user!.id,
        type: 'ORDER',
        title: 'New Order',
        message: `Order ${order.orderNumber} has been placed`,
        data: { orderId: order.id },
      },
    });

    res.status(201).json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

// Get user orders
router.get('/my-orders', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = '1', limit = '10', status } = req.query;
    const where: Record<string, unknown> = { userId: req.user!.id };
    if (status) where.status = status;

    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: { items: { include: { menuItem: true } }, payment: true, restaurant: true },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit),
      }),
      prisma.order.count({ where }),
    ]);

    res.json({ success: true, data: orders, pagination: { page: Number(page), limit: Number(limit), total } });
  } catch (error) {
    next(error);
  }
});

// Get order by ID
router.get('/:id', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: req.params.id },
      include: {
        items: { include: { menuItem: true, variant: true } },
        payment: true,
        restaurant: true,
        user: { select: { firstName: true, lastName: true, email: true, phone: true } },
      },
    });
    if (!order) throw new AppError('Order not found', 404);
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

// Update order status (admin/staff)
router.patch('/:id/status', authenticate, authorize('ADMIN', 'MANAGER', 'CHEF', 'WAITER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id: req.params.id },
      data: { status },
      include: { items: { include: { menuItem: true } } },
    });
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
});

// Process payment
router.post('/:id/pay', authenticate, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { method, transactionId } = req.body;
    const order = await prisma.order.findUnique({ where: { id: req.params.id } });
    if (!order) throw new AppError('Order not found', 404);

    const payment = await prisma.payment.create({
      data: {
        orderId: order.id,
        method,
        amount: order.total,
        transactionId,
        status: method === 'CASH' ? 'PENDING' : 'COMPLETED',
        paidAt: method !== 'CASH' ? new Date() : undefined,
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { status: 'CONFIRMED' },
    });

    res.json({ success: true, data: payment });
  } catch (error) {
    next(error);
  }
});

// Restaurant orders (admin)
router.get('/restaurant/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'CHEF', 'WAITER', 'CASHIER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, type, page = '1', limit = '20' } = req.query;
    const where: Record<string, unknown> = { restaurantId: req.params.restaurantId };
    if (status) where.status = status;
    if (type) where.type = type;

    const skip = (Number(page) - 1) * Number(limit);
    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          items: { include: { menuItem: true } },
          user: { select: { firstName: true, lastName: true, phone: true } },
          payment: true,
          table: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: Number(limit),
      }),
      prisma.order.count({ where }),
    ]);

    res.json({ success: true, data: orders, pagination: { page: Number(page), limit: Number(limit), total } });
  } catch (error) {
    next(error);
  }
});

export default router;
