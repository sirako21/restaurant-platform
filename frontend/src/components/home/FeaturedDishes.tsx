'use client';

import { motion } from 'framer-motion';
import { Star, Clock, Flame, Plus } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

const featuredDishes = [
  { id: '1', name: 'Doro Wot', description: 'Spicy chicken stew with berbere, served with injera', price: 350, rating: 4.9, prepTime: 45, spiceLevel: 3, image: '🥘', category: 'Ethiopian' },
  { id: '2', name: 'Kitfo', description: 'Premium minced raw beef seasoned with mitmita and niter kibbeh', price: 420, rating: 4.8, prepTime: 15, spiceLevel: 2, image: '🥩', category: 'Ethiopian' },
  { id: '3', name: 'Mixed Grill Platter', description: 'Grilled chicken, beef tenderloin, lamb sausage, and vegetables', price: 780, rating: 4.9, prepTime: 40, spiceLevel: 1, image: '🍖', category: 'Grilled' },
  { id: '4', name: 'Grilled Salmon', description: 'Atlantic salmon with lemon butter sauce and asparagus', price: 550, rating: 4.7, prepTime: 25, spiceLevel: 0, image: '🐟', category: 'Seafood' },
  { id: '5', name: 'Tibs Special', description: 'Sautéed cubes of premium beef with rosemary and jalapeño', price: 380, rating: 4.8, prepTime: 25, spiceLevel: 2, image: '🍳', category: 'Ethiopian' },
  { id: '6', name: 'Chocolate Lava Cake', description: 'Warm dark chocolate cake with molten center and vanilla ice cream', price: 220, rating: 4.9, prepTime: 15, spiceLevel: 0, image: '🍫', category: 'Dessert' },
];

export default function FeaturedDishes() {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (dish: typeof featuredDishes[0]) => {
    addItem({
      menuItemId: dish.id,
      name: dish.name,
      price: dish.price,
      image: dish.image,
      quantity: 1,
    });
    toast.success(`${dish.name} added to cart!`);
  };

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Specialties</span>
          <h2 className="text-4xl sm:text-5xl font-bold mt-3">
            Featured <span className="gradient-text">Dishes</span>
          </h2>
          <p className="text-muted mt-4 max-w-2xl mx-auto">
            Handcrafted with passion using the finest ingredients. Each dish is a masterpiece of flavor and presentation.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group rounded-2xl border border-border bg-card-bg backdrop-blur-sm overflow-hidden hover:shadow-xl hover:shadow-shadow-color transition-all duration-500"
            >
              {/* Image area */}
              <div className="relative h-48 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 flex items-center justify-center">
                <span className="text-7xl group-hover:scale-110 transition-transform duration-500">{dish.image}</span>
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass text-xs font-medium">
                  {dish.category}
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 text-white text-xs">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {dish.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{dish.name}</h3>
                <p className="text-sm text-muted mt-1 line-clamp-2">{dish.description}</p>

                <div className="flex items-center gap-4 mt-3 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {dish.prepTime} min
                  </span>
                  {dish.spiceLevel > 0 && (
                    <span className="flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-orange-500" />
                      {'🌶️'.repeat(dish.spiceLevel)}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <span className="text-xl font-bold text-primary">{formatPrice(dish.price)}</span>
                  <button
                    onClick={() => handleAddToCart(dish)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
