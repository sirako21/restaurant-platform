import { Router, Request, Response, NextFunction } from 'express';
import prisma from '../utils/prisma';
import { authenticate, authorize } from '../middleware/auth';
import { AppError } from '../middleware/errorHandler';
import { slugify, paginate } from '../utils/helpers';

const router = Router();

// Public: Get menu items
router.get('/:restaurantSlug/items', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { restaurantSlug } = req.params;
    const { category, search, featured, page = '1', limit = '20', sort = 'sortOrder' } = req.query;

    const restaurant = await prisma.restaurant.findUnique({ where: { slug: restaurantSlug } });
    if (!restaurant) throw new AppError('Restaurant not found', 404);

    const where: Record<string, unknown> = {
      restaurantId: restaurant.id,
      isAvailable: true,
    };
    if (category) where.category = { slug: category as string };
    if (featured === 'true') where.isFeatured = true;
    if (search) {
      where.OR = [
        { name: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
        { tags: { has: search as string } },
      ];
    }

    const orderBy: Record<string, string> = {};
    if (sort === 'price_asc') orderBy.price = 'asc';
    else if (sort === 'price_desc') orderBy.price = 'desc';
    else if (sort === 'popular') orderBy.orderCount = 'desc';
    else if (sort === 'rating') orderBy.rating = 'desc';
    else orderBy.sortOrder = 'asc';

    const pagination = paginate(Number(page), Number(limit));
    const [items, total] = await Promise.all([
      prisma.menuItem.findMany({
        where,
        include: { category: true, variants: true },
        orderBy,
        ...pagination,
      }),
      prisma.menuItem.count({ where }),
    ]);

    res.json({
      success: true,
      data: items,
      pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
    });
  } catch (error) {
    next(error);
  }
});

// Public: Get categories
router.get('/:restaurantSlug/categories', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const restaurant = await prisma.restaurant.findUnique({ where: { slug: req.params.restaurantSlug } });
    if (!restaurant) throw new AppError('Restaurant not found', 404);

    const categories = await prisma.category.findMany({
      where: { restaurantId: restaurant.id, isActive: true },
      include: { _count: { select: { menuItems: { where: { isAvailable: true } } } } },
      orderBy: { sortOrder: 'asc' },
    });
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
});

// Public: Get single item
router.get('/item/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const item = await prisma.menuItem.findUnique({
      where: { id: req.params.id },
      include: { category: true, variants: true, reviews: { include: { user: { select: { firstName: true, lastName: true, avatar: true } } }, take: 10, orderBy: { createdAt: 'desc' } } },
    });
    if (!item) throw new AppError('Menu item not found', 404);
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

// Admin: Create menu item
router.post('/', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, variants, ...data } = req.body;
    const slug = slugify(name);
    const item = await prisma.menuItem.create({
      data: {
        ...data,
        name,
        slug,
        restaurantId: req.user!.restaurantId!,
        variants: variants ? { create: variants } : undefined,
      },
      include: { category: true, variants: true },
    });
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

// Admin: Update menu item
router.put('/:id', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { variants, ...data } = req.body;
    if (data.name) data.slug = slugify(data.name);

    const item = await prisma.menuItem.update({
      where: { id: req.params.id },
      data,
      include: { category: true, variants: true },
    });
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
});

// Admin: Delete menu item
router.delete('/:id', authenticate, authorize('ADMIN', 'MANAGER', 'SUPER_ADMIN'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.menuItem.delete({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Item deleted' });
  } catch (error) {
    next(error);
  }
});

export default router;
