'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, Star, Clock, Flame, Plus, Heart, Leaf, X } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  prepTime: number;
  spiceLevel: number;
  image: string;
  category: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
  calories?: number;
  ingredients?: string[];
}

const categories = ['All', 'Ethiopian Classics', 'Grilled & BBQ', 'Seafood', 'Salads & Appetizers', 'Pasta & International', 'Beverages', 'Desserts'];

const menuItems: MenuItem[] = [
  { id: '1', name: 'Doro Wot', description: 'Spicy chicken stew slow-cooked with berbere spice, served with injera.', price: 350, rating: 4.9, prepTime: 45, spiceLevel: 3, image: '🥘', category: 'Ethiopian Classics', calories: 580, ingredients: ['Chicken', 'Berbere', 'Onion', 'Garlic', 'Eggs'] },
  { id: '2', name: 'Kitfo', description: 'Premium minced raw beef seasoned with mitmita and niter kibbeh.', price: 420, rating: 4.8, prepTime: 15, spiceLevel: 2, image: '🥩', category: 'Ethiopian Classics', calories: 450, ingredients: ['Beef', 'Mitmita', 'Niter Kibbeh'] },
  { id: '3', name: 'Tibs Special', description: 'Sautéed cubes of premium beef with rosemary, jalapeño, onions.', price: 380, rating: 4.8, prepTime: 25, spiceLevel: 2, image: '🍳', category: 'Ethiopian Classics', calories: 520 },
  { id: '4', name: 'Shiro', description: 'Creamy chickpea stew with garlic and ginger.', price: 180, rating: 4.7, prepTime: 30, spiceLevel: 1, image: '🍲', category: 'Ethiopian Classics', isVegetarian: true, isVegan: true, calories: 320 },
  { id: '5', name: 'Beyaynetu', description: 'Ethiopian fasting platter with assorted vegetable dishes on injera.', price: 280, rating: 4.6, prepTime: 35, spiceLevel: 1, image: '🥗', category: 'Ethiopian Classics', isVegetarian: true, isVegan: true, calories: 450 },
  { id: '6', name: 'Grilled Lamb Chops', description: 'Herb-marinated lamb chops grilled to perfection.', price: 650, rating: 4.9, prepTime: 30, spiceLevel: 1, image: '🍖', category: 'Grilled & BBQ', calories: 620 },
  { id: '7', name: 'BBQ Ribs', description: 'Slow-smoked pork ribs glazed with signature BBQ sauce.', price: 580, rating: 4.8, prepTime: 60, spiceLevel: 1, image: '🍗', category: 'Grilled & BBQ', calories: 750 },
  { id: '8', name: 'Mixed Grill Platter', description: 'A feast of grilled chicken, beef tenderloin, and lamb sausage.', price: 780, rating: 4.9, prepTime: 40, spiceLevel: 1, image: '🥓', category: 'Grilled & BBQ', calories: 850 },
  { id: '9', name: 'Grilled Salmon', description: 'Atlantic salmon fillet with lemon butter sauce and asparagus.', price: 550, rating: 4.7, prepTime: 25, spiceLevel: 0, image: '🐟', category: 'Seafood', calories: 480 },
  { id: '10', name: 'Shrimp Linguine', description: 'Jumbo shrimp tossed in creamy garlic white wine sauce.', price: 480, rating: 4.6, prepTime: 20, spiceLevel: 0, image: '🦐', category: 'Seafood', calories: 560 },
  { id: '11', name: 'Caesar Salad', description: 'Crisp romaine, parmesan, croutons, and house-made dressing.', price: 180, rating: 4.5, prepTime: 10, spiceLevel: 0, image: '🥬', category: 'Salads & Appetizers', calories: 280 },
  { id: '12', name: 'Bruschetta', description: 'Toasted sourdough topped with fresh tomatoes and basil.', price: 160, rating: 4.4, prepTime: 10, spiceLevel: 0, image: '🍞', category: 'Salads & Appetizers', isVegetarian: true, calories: 220 },
  { id: '13', name: 'Truffle Mushroom Pasta', description: 'Handmade fettuccine with wild mushrooms and truffle oil.', price: 420, rating: 4.7, prepTime: 20, spiceLevel: 0, image: '🍝', category: 'Pasta & International', isVegetarian: true, calories: 520 },
  { id: '14', name: 'Ethiopian Coffee', description: 'Traditional Ethiopian coffee ceremony with freshly roasted beans.', price: 120, rating: 4.9, prepTime: 20, spiceLevel: 0, image: '☕', category: 'Beverages', isVegan: true, calories: 5 },
  { id: '15', name: 'Fresh Mango Smoothie', description: 'Blended fresh mango with yogurt and honey.', price: 100, rating: 4.6, prepTime: 5, spiceLevel: 0, image: '🥭', category: 'Beverages', isVegetarian: true, calories: 180 },
  { id: '16', name: 'Tiramisu', description: 'Classic Italian tiramisu with espresso-soaked ladyfingers.', price: 200, rating: 4.8, prepTime: 10, spiceLevel: 0, image: '🍰', category: 'Desserts', isVegetarian: true, calories: 380 },
  { id: '17', name: 'Chocolate Lava Cake', description: 'Warm dark chocolate cake with molten center.', price: 220, rating: 4.9, prepTime: 15, spiceLevel: 0, image: '🍫', category: 'Desserts', isVegetarian: true, calories: 450 },
];

export default function MenuContent() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'default' | 'price_asc' | 'price_desc' | 'rating'>('default');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const addItem = useCartStore((s) => s.addItem);

  const filteredItems = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== 'All') {
      items = items.filter((i) => i.category === activeCategory);
    }
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(
        (i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price_asc') items = [...items].sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') items = [...items].sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') items = [...items].sort((a, b) => b.rating - a.rating);
    return items;
  }, [activeCategory, search, sortBy]);

  const handleAddToCart = (item: MenuItem) => {
    addItem({ menuItemId: item.id, name: item.name, price: item.price, image: item.image, quantity: 1 });
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold">
          Our <span className="gradient-text">Menu</span>
        </h1>
        <p className="text-muted mt-4 max-w-2xl mx-auto">
          Discover our carefully curated selection of dishes, crafted with the finest ingredients.
        </p>
      </div>

      {/* Search & Filter bar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes, ingredients..."
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border hover:bg-surface-hover transition-all"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm font-medium">Filters</span>
        </button>
      </div>

      {/* Sort options */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 flex flex-wrap gap-3"
          >
            {[
              { value: 'default' as const, label: 'Default' },
              { value: 'price_asc' as const, label: 'Price: Low to High' },
              { value: 'price_desc' as const, label: 'Price: High to Low' },
              { value: 'rating' as const, label: 'Top Rated' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setSortBy(option.value)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  sortBy === option.value
                    ? 'bg-primary text-white'
                    : 'bg-surface-hover text-foreground hover:bg-border'
                }`}
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg shadow-primary/25'
                : 'bg-surface-hover text-foreground hover:bg-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-card-bg backdrop-blur-sm overflow-hidden hover:shadow-xl hover:shadow-shadow-color transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <div className="relative h-44 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 flex items-center justify-center">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-500">{item.image}</span>
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/60 text-white text-xs">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  {item.rating}
                </div>
                {(item.isVegetarian || item.isVegan) && (
                  <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-green-500/90 text-white text-xs flex items-center gap-1">
                    <Leaf className="w-3 h-3" />
                    {item.isVegan ? 'Vegan' : 'Veg'}
                  </div>
                )}
                <button
                  onClick={(e) => { e.stopPropagation(); }}
                  className="absolute bottom-3 right-3 p-2 rounded-full glass opacity-0 group-hover:opacity-100 transition-all hover:bg-primary/20"
                >
                  <Heart className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4">
                <h3 className="font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                <p className="text-sm text-muted mt-1 line-clamp-2">{item.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.prepTime}m</span>
                  {item.spiceLevel > 0 && (
                    <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-orange-500" />{'🌶️'.repeat(item.spiceLevel)}</span>
                  )}
                  {item.calories && <span>{item.calories} cal</span>}
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
                  <span className="text-lg font-bold text-primary">{formatPrice(item.price)}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleAddToCart(item); }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium hover:shadow-lg hover:shadow-primary/25 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <span className="text-6xl block mb-4">🔍</span>
          <h3 className="text-xl font-bold">No dishes found</h3>
          <p className="text-muted mt-2">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Item detail modal */}
      <AnimatePresence>
        {selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setSelectedItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-lg bg-surface rounded-2xl z-50 overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-56 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 flex items-center justify-center">
                <span className="text-8xl">{selectedItem.image}</span>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute top-4 right-4 p-2 rounded-full glass"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedItem.name}</h2>
                    <p className="text-sm text-muted mt-1">{selectedItem.category}</p>
                  </div>
                  <span className="text-2xl font-bold text-primary">{formatPrice(selectedItem.price)}</span>
                </div>
                <p className="text-muted">{selectedItem.description}</p>
                <div className="flex flex-wrap gap-3">
                  <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-hover text-sm">
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" /> {selectedItem.rating}
                  </span>
                  <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-hover text-sm">
                    <Clock className="w-3.5 h-3.5" /> {selectedItem.prepTime} min
                  </span>
                  {selectedItem.calories && (
                    <span className="px-3 py-1.5 rounded-lg bg-surface-hover text-sm">{selectedItem.calories} cal</span>
                  )}
                  {selectedItem.spiceLevel > 0 && (
                    <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-surface-hover text-sm">
                      <Flame className="w-3.5 h-3.5 text-orange-500" /> {'🌶️'.repeat(selectedItem.spiceLevel)}
                    </span>
                  )}
                </div>
                {selectedItem.ingredients && (
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Ingredients</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.ingredients.map((ing) => (
                        <span key={ing} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">{ing}</span>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  onClick={() => { handleAddToCart(selectedItem); setSelectedItem(null); }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add to Cart — {formatPrice(selectedItem.price)}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
