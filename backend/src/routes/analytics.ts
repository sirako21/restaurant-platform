import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/dashboard/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { restaurantId } = req.params;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 86400000);

    const [
      totalOrders,
      todayOrders,
      totalRevenue,
      todayRevenue,
      totalCustomers,
      pendingOrders,
      activeReservations,
      lowStockItems,
      recentOrders,
      topItems,
      dailyRevenue,
    ] = await Promise.all([
      prisma.order.count({ where: { restaurantId } }),
      prisma.order.count({ where: { restaurantId, createdAt: { gte: today } } }),
      prisma.order.aggregate({ where: { restaurantId, status: { in: ['COMPLETED', 'DELIVERED'] } }, _sum: { total: true } }),
      prisma.order.aggregate({ where: { restaurantId, createdAt: { gte: today }, status: { in: ['COMPLETED', 'DELIVERED'] } }, _sum: { total: true } }),
      prisma.order.findMany({ where: { restaurantId }, select: { userId: true }, distinct: ['userId'] }),
      prisma.order.count({ where: { restaurantId, status: { in: ['PENDING', 'CONFIRMED', 'PREPARING'] } } }),
      prisma.reservation.count({ where: { restaurantId, status: { in: ['PENDING', 'CONFIRMED'] }, date: { gte: today } } }),
      prisma.inventoryItem.count({ where: { restaurantId, quantity: { lte: 10 } } }),
      prisma.order.findMany({
        where: { restaurantId },
        include: { user: { select: { firstName: true, lastName: true } }, items: { include: { menuItem: true } } },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
      prisma.menuItem.findMany({
        where: { restaurantId },
        orderBy: { orderCount: 'desc' },
        take: 5,
        select: { id: true, name: true, price: true, orderCount: true, rating: true, images: true },
      }),
      prisma.order.groupBy({
        by: ['createdAt'],
        where: { restaurantId, createdAt: { gte: thirtyDaysAgo }, status: { in: ['COMPLETED', 'DELIVERED'] } },
        _sum: { total: true },
        _count: true,
      }),
    ]);

    // Aggregate daily revenue by date
    const revenueByDay = dailyRevenue.reduce<Record<string, { revenue: number; orders: number }>>((acc, item) => {
      const day = item.createdAt.toISOString().split('T')[0];
      if (!acc[day]) acc[day] = { revenue: 0, orders: 0 };
      acc[day].revenue += item._sum.total || 0;
      acc[day].orders += item._count;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        stats: {
          totalOrders,
          todayOrders,
          totalRevenue: totalRevenue._sum.total || 0,
          todayRevenue: todayRevenue._sum.total || 0,
          totalCustomers: totalCustomers.length,
          pendingOrders,
          activeReservations,
          lowStockItems,
        },
        recentOrders,
        topItems,
        revenueChart: Object.entries(revenueByDay).map(([date, data]) => ({ date, ...data })).sort((a, b) => a.date.localeCompare(b.date)),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/sales/:restaurantId', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { restaurantId } = req.params;
    const { period = '30' } = req.query;
    const startDate = new Date(Date.now() - Number(period) * 86400000);

    const orders = await prisma.order.findMany({
      where: { restaurantId, createdAt: { gte: startDate }, status: { in: ['COMPLETED', 'DELIVERED'] } },
      select: { total: true, createdAt: true, type: true },
    });

    const byType = orders.reduce<Record<string, number>>((acc, o) => {
      acc[o.type] = (acc[o.type] || 0) + o.total;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        totalSales: orders.reduce((s, o) => s + o.total, 0),
        orderCount: orders.length,
        averageOrder: orders.length ? orders.reduce((s, o) => s + o.total, 0) / orders.length : 0,
        salesByType: byType,
      },
    });
  } catch (error) {
    next(error);
  }
});

export default router;
