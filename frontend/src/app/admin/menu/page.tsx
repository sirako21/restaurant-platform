'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Star, ToggleLeft, ToggleRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

const menuItems = [
  { id: '1', name: 'Doro Wot', category: 'Ethiopian Classics', price: 350, rating: 4.9, orders: 156, available: true, featured: true },
  { id: '2', name: 'Kitfo', category: 'Ethiopian Classics', price: 420, rating: 4.8, orders: 134, available: true, featured: true },
  { id: '3', name: 'Tibs Special', category: 'Ethiopian Classics', price: 380, rating: 4.8, orders: 112, available: true, featured: true },
  { id: '4', name: 'Shiro', category: 'Ethiopian Classics', price: 180, rating: 4.7, orders: 98, available: true, featured: false },
  { id: '5', name: 'Grilled Lamb Chops', category: 'Grilled & BBQ', price: 650, rating: 4.9, orders: 76, available: true, featured: true },
  { id: '6', name: 'BBQ Ribs', category: 'Grilled & BBQ', price: 580, rating: 4.8, orders: 64, available: false, featured: false },
  { id: '7', name: 'Grilled Salmon', category: 'Seafood', price: 550, rating: 4.7, orders: 52, available: true, featured: false },
  { id: '8', name: 'Tiramisu', category: 'Desserts', price: 200, rating: 4.8, orders: 89, available: true, featured: false },
  { id: '9', name: 'Ethiopian Coffee', category: 'Beverages', price: 120, rating: 4.9, orders: 203, available: true, featured: false },
];

export default function MenuManagement() {
  const [search, setSearch] = useState('');

  const filtered = menuItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Menu Management</h1>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search items..." className="pl-10 pr-4 py-2 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium hover:shadow-lg transition-all">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="text-left px-6 py-4 font-medium text-muted">Item</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Category</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Price</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Rating</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Orders</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Available</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Featured</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{item.name}</td>
                  <td className="px-6 py-4 text-muted">{item.category}</td>
                  <td className="px-6 py-4 font-bold text-primary">{formatPrice(item.price)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      {item.rating}
                    </div>
                  </td>
                  <td className="px-6 py-4">{item.orders}</td>
                  <td className="px-6 py-4">
                    {item.available ? <ToggleRight className="w-6 h-6 text-green-500" /> : <ToggleLeft className="w-6 h-6 text-muted" />}
                  </td>
                  <td className="px-6 py-4">
                    {item.featured && <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">Featured</span>}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      <button className="p-2 rounded-lg hover:bg-surface-hover transition-colors text-blue-500" title="Edit"><Edit className="w-4 h-4" /></button>
                      <button className="p-2 rounded-lg hover:bg-surface-hover transition-colors text-red-500" title="Delete"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
