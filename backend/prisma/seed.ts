import { PrismaClient, UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create restaurant
  const restaurant = await prisma.restaurant.create({
    data: {
      name: 'Addis Fine Dining',
      slug: 'addis-fine-dining',
      description: 'Experience the finest Ethiopian and international cuisine in an elegant setting. Our master chefs blend traditional flavors with modern culinary techniques.',
      address: 'Bole Road, Addis Ababa',
      city: 'Addis Ababa',
      country: 'Ethiopia',
      phone: '+251-911-123456',
      email: 'info@addisfinedining.com',
      website: 'https://addisfinedining.com',
      latitude: 9.0054,
      longitude: 38.7636,
      openingTime: '08:00',
      closingTime: '23:00',
    },
  });

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@addisfinedining.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: UserRole.ADMIN,
      restaurantId: restaurant.id,
      phone: '+251-911-000001',
      emailVerified: true,
    },
  });

  // Create staff
  const staffPassword = await bcrypt.hash('staff123', 12);
  const chefUser = await prisma.user.create({
    data: {
      email: 'chef@addisfinedining.com',
      password: staffPassword,
      firstName: 'Dawit',
      lastName: 'Bekele',
      role: UserRole.CHEF,
      restaurantId: restaurant.id,
      phone: '+251-911-000002',
    },
  });

  const waiterUser = await prisma.user.create({
    data: {
      email: 'waiter@addisfinedining.com',
      password: staffPassword,
      firstName: 'Sara',
      lastName: 'Haile',
      role: UserRole.WAITER,
      restaurantId: restaurant.id,
      phone: '+251-911-000003',
    },
  });

  await prisma.staff.createMany({
    data: [
      { userId: admin.id, restaurantId: restaurant.id, position: 'Restaurant Manager', salary: 25000 },
      { userId: chefUser.id, restaurantId: restaurant.id, position: 'Head Chef', salary: 20000 },
      { userId: waiterUser.id, restaurantId: restaurant.id, position: 'Senior Waiter', salary: 8000 },
    ],
  });

  // Create customer
  const customerPassword = await bcrypt.hash('customer123', 12);
  await prisma.user.create({
    data: {
      email: 'customer@example.com',
      password: customerPassword,
      firstName: 'Abebe',
      lastName: 'Kebede',
      role: UserRole.CUSTOMER,
      phone: '+251-911-000010',
    },
  });

  // Create categories
  const categories = await Promise.all([
    prisma.category.create({ data: { name: 'Ethiopian Classics', slug: 'ethiopian-classics', description: 'Traditional Ethiopian dishes', icon: 'utensils', sortOrder: 1, restaurantId: restaurant.id } }),
    prisma.category.create({ data: { name: 'Grilled & BBQ', slug: 'grilled-bbq', description: 'Premium grilled meats and BBQ', icon: 'flame', sortOrder: 2, restaurantId: restaurant.id } }),
    prisma.category.create({ data: { name: 'Seafood', slug: 'seafood', description: 'Fresh seafood selections', icon: 'fish', sortOrder: 3, restaurantId: restaurant.id } }),
    prisma.category.create({ data: { name: 'Salads & Appetizers', slug: 'salads-appetizers', description: 'Fresh salads and starters', icon: 'salad', sortOrder: 4, restaurantId: restaurant.id } }),
    prisma.category.create({ data: { name: 'Pasta & International', slug: 'pasta-international', description: 'International cuisine', icon: 'globe', sortOrder: 5, restaurantId: restaurant.id } }),
    prisma.category.create({ data: { name: 'Beverages', slug: 'beverages', description: 'Refreshing drinks and cocktails', icon: 'coffee', sortOrder: 6, restaurantId: restaurant.id } }),
    prisma.category.create({ data: { name: 'Desserts', slug: 'desserts', description: 'Sweet endings', icon: 'cake', sortOrder: 7, restaurantId: restaurant.id } }),
  ]);

  // Create menu items
  const menuItems = [
    { name: 'Doro Wot', slug: 'doro-wot', description: 'Spicy chicken stew slow-cooked with berbere spice, served with injera. A true Ethiopian classic with hard-boiled eggs.', price: 350, categoryId: categories[0].id, images: ['/images/doro-wot.jpg'], isFeatured: true, spiceLevel: 3, preparationTime: 45, calories: 580, protein: 35, carbs: 45, fat: 22, ingredients: ['Chicken', 'Berbere', 'Onion', 'Garlic', 'Niter Kibbeh', 'Eggs'], tags: ['spicy', 'traditional', 'popular'] },
    { name: 'Kitfo', slug: 'kitfo', description: 'Premium minced raw beef seasoned with mitmita and niter kibbeh. Served with ayib and gomen.', price: 420, categoryId: categories[0].id, images: ['/images/kitfo.jpg'], isFeatured: true, spiceLevel: 2, preparationTime: 15, calories: 450, protein: 42, carbs: 5, fat: 30, ingredients: ['Beef', 'Mitmita', 'Niter Kibbeh', 'Ayib', 'Gomen'], tags: ['raw', 'traditional', 'premium'] },
    { name: 'Tibs Special', slug: 'tibs-special', description: 'Sautéed cubes of premium beef with rosemary, jalapeño, onions, and tomatoes.', price: 380, categoryId: categories[0].id, images: ['/images/tibs.jpg'], isFeatured: true, spiceLevel: 2, preparationTime: 25, calories: 520, protein: 38, carbs: 15, fat: 28, ingredients: ['Beef', 'Rosemary', 'Jalapeño', 'Onion', 'Tomato'], tags: ['sauteed', 'popular'] },
    { name: 'Shiro', slug: 'shiro', description: 'Creamy chickpea stew with garlic and ginger, a beloved vegetarian classic.', price: 180, categoryId: categories[0].id, images: ['/images/shiro.jpg'], isVegetarian: true, isVegan: true, spiceLevel: 1, preparationTime: 30, calories: 320, protein: 18, carbs: 42, fat: 8, ingredients: ['Chickpea flour', 'Garlic', 'Ginger', 'Onion'], tags: ['vegetarian', 'vegan', 'popular'] },
    { name: 'Beyaynetu', slug: 'beyaynetu', description: 'Ethiopian fasting platter with assorted vegetable dishes on injera. Perfect for sharing.', price: 280, categoryId: categories[0].id, images: ['/images/beyaynetu.jpg'], isVegetarian: true, isVegan: true, spiceLevel: 1, preparationTime: 35, calories: 450, protein: 15, carbs: 65, fat: 12, ingredients: ['Lentils', 'Cabbage', 'Beets', 'Potatoes', 'Greens'], tags: ['vegetarian', 'sharing', 'fasting'] },
    { name: 'Grilled Lamb Chops', slug: 'grilled-lamb-chops', description: 'Herb-marinated lamb chops grilled to perfection, served with roasted vegetables and mint sauce.', price: 650, categoryId: categories[1].id, images: ['/images/lamb-chops.jpg'], isFeatured: true, spiceLevel: 1, preparationTime: 30, calories: 620, protein: 45, carbs: 12, fat: 35, ingredients: ['Lamb', 'Rosemary', 'Thyme', 'Garlic', 'Mint'], tags: ['premium', 'grilled'] },
    { name: 'BBQ Ribs', slug: 'bbq-ribs', description: 'Slow-smoked pork ribs glazed with our signature BBQ sauce. Fall-off-the-bone tender.', price: 580, categoryId: categories[1].id, images: ['/images/bbq-ribs.jpg'], spiceLevel: 1, preparationTime: 60, calories: 750, protein: 48, carbs: 25, fat: 42, ingredients: ['Pork Ribs', 'BBQ Sauce', 'Spice Rub'], tags: ['bbq', 'slow-cooked'] },
    { name: 'Mixed Grill Platter', slug: 'mixed-grill-platter', description: 'A feast of grilled chicken, beef tenderloin, lamb sausage, and vegetables.', price: 780, categoryId: categories[1].id, images: ['/images/mixed-grill.jpg'], isFeatured: true, preparationTime: 40, calories: 850, protein: 65, carbs: 20, fat: 48, ingredients: ['Chicken', 'Beef', 'Lamb', 'Bell Peppers', 'Onion'], tags: ['sharing', 'premium', 'popular'] },
    { name: 'Grilled Salmon', slug: 'grilled-salmon', description: 'Atlantic salmon fillet with lemon butter sauce, asparagus, and wild rice.', price: 550, categoryId: categories[2].id, images: ['/images/salmon.jpg'], isGlutenFree: true, preparationTime: 25, calories: 480, protein: 42, carbs: 22, fat: 24, ingredients: ['Salmon', 'Lemon', 'Butter', 'Asparagus', 'Wild Rice'], tags: ['healthy', 'seafood'] },
    { name: 'Shrimp Linguine', slug: 'shrimp-linguine', description: 'Jumbo shrimp tossed in creamy garlic white wine sauce with fresh linguine.', price: 480, categoryId: categories[2].id, images: ['/images/shrimp-linguine.jpg'], preparationTime: 20, calories: 560, protein: 32, carbs: 55, fat: 20, ingredients: ['Shrimp', 'Linguine', 'Garlic', 'White Wine', 'Cream'], tags: ['pasta', 'seafood'] },
    { name: 'Caesar Salad', slug: 'caesar-salad', description: 'Crisp romaine lettuce, parmesan, croutons, and our house-made Caesar dressing.', price: 180, categoryId: categories[3].id, images: ['/images/caesar-salad.jpg'], preparationTime: 10, calories: 280, protein: 12, carbs: 18, fat: 16, ingredients: ['Romaine', 'Parmesan', 'Croutons', 'Caesar Dressing'], tags: ['salad', 'light'] },
    { name: 'Bruschetta', slug: 'bruschetta', description: 'Toasted sourdough topped with fresh tomatoes, basil, mozzarella, and balsamic glaze.', price: 160, categoryId: categories[3].id, images: ['/images/bruschetta.jpg'], isVegetarian: true, preparationTime: 10, calories: 220, protein: 8, carbs: 28, fat: 10, ingredients: ['Sourdough', 'Tomato', 'Basil', 'Mozzarella', 'Balsamic'], tags: ['appetizer', 'italian'] },
    { name: 'Truffle Mushroom Pasta', slug: 'truffle-mushroom-pasta', description: 'Handmade fettuccine with wild mushrooms, truffle oil, and aged parmesan.', price: 420, categoryId: categories[4].id, images: ['/images/truffle-pasta.jpg'], isVegetarian: true, preparationTime: 20, calories: 520, protein: 16, carbs: 58, fat: 24, ingredients: ['Fettuccine', 'Mushrooms', 'Truffle Oil', 'Parmesan', 'Cream'], tags: ['pasta', 'vegetarian', 'premium'] },
    { name: 'Ethiopian Coffee Ceremony', slug: 'ethiopian-coffee', description: 'Traditional Ethiopian coffee ceremony with freshly roasted beans. An authentic experience.', price: 120, categoryId: categories[5].id, images: ['/images/coffee.jpg'], isVegan: true, isVegetarian: true, isGlutenFree: true, preparationTime: 20, calories: 5, protein: 0, carbs: 1, fat: 0, ingredients: ['Ethiopian Coffee Beans'], tags: ['traditional', 'ceremony', 'popular'] },
    { name: 'Fresh Mango Smoothie', slug: 'mango-smoothie', description: 'Blended fresh mango with yogurt and a hint of honey. Refreshing and tropical.', price: 100, categoryId: categories[5].id, images: ['/images/mango-smoothie.jpg'], isVegetarian: true, isGlutenFree: true, preparationTime: 5, calories: 180, protein: 4, carbs: 38, fat: 2, ingredients: ['Mango', 'Yogurt', 'Honey'], tags: ['smoothie', 'fresh', 'cold'] },
    { name: 'Tiramisu', slug: 'tiramisu', description: 'Classic Italian tiramisu with espresso-soaked ladyfingers and mascarpone cream.', price: 200, categoryId: categories[6].id, images: ['/images/tiramisu.jpg'], isVegetarian: true, preparationTime: 10, calories: 380, protein: 6, carbs: 42, fat: 20, ingredients: ['Mascarpone', 'Espresso', 'Ladyfingers', 'Cocoa'], tags: ['dessert', 'italian', 'popular'] },
    { name: 'Chocolate Lava Cake', slug: 'chocolate-lava-cake', description: 'Warm dark chocolate cake with a molten center, served with vanilla ice cream.', price: 220, categoryId: categories[6].id, images: ['/images/lava-cake.jpg'], isVegetarian: true, isFeatured: true, preparationTime: 15, calories: 450, protein: 8, carbs: 52, fat: 24, ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Flour', 'Vanilla Ice Cream'], tags: ['dessert', 'chocolate', 'premium'] },
  ];

  for (const item of menuItems) {
    await prisma.menuItem.create({
      data: { ...item, restaurantId: restaurant.id },
    });
  }

  // Create tables
  for (let i = 1; i <= 15; i++) {
    await prisma.restaurantTable.create({
      data: {
        number: i,
        capacity: i <= 5 ? 2 : i <= 10 ? 4 : i <= 13 ? 6 : 8,
        floor: i <= 10 ? 'Ground Floor' : 'Terrace',
        restaurantId: restaurant.id,
      },
    });
  }

  // Create coupons
  await prisma.coupon.createMany({
    data: [
      { code: 'WELCOME20', description: 'Welcome discount for new customers', discountType: 'percentage', value: 20, maxDiscount: 200, restaurantId: restaurant.id, validUntil: new Date('2027-12-31') },
      { code: 'LUNCH50', description: 'Lunch special - 50 ETB off', discountType: 'fixed', value: 50, minOrder: 200, restaurantId: restaurant.id, validUntil: new Date('2027-06-30') },
      { code: 'FAMILY15', description: 'Family dining discount', discountType: 'percentage', value: 15, minOrder: 500, maxDiscount: 300, restaurantId: restaurant.id, validUntil: new Date('2027-12-31') },
    ],
  });

  // Create suppliers
  await prisma.supplier.createMany({
    data: [
      { name: 'Fresh Farm Produce', contactName: 'Tewodros Mengistu', phone: '+251-911-200001', email: 'orders@freshfarm.et', address: 'Merkato, Addis Ababa', restaurantId: restaurant.id },
      { name: 'Habesha Meats', contactName: 'Yonas Tadesse', phone: '+251-911-200002', email: 'sales@habeshameats.et', address: 'Bole, Addis Ababa', restaurantId: restaurant.id },
      { name: 'Spice Kingdom', contactName: 'Hanna Alem', phone: '+251-911-200003', email: 'info@spicekingdom.et', address: 'Piazza, Addis Ababa', restaurantId: restaurant.id },
    ],
  });

  console.log('✅ Database seeded successfully!');
  console.log('\n📧 Login credentials:');
  console.log('  Admin: admin@addisfinedining.com / admin123');
  console.log('  Chef: chef@addisfinedining.com / staff123');
  console.log('  Waiter: waiter@addisfinedining.com / staff123');
  console.log('  Customer: customer@example.com / customer123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
