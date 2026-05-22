'use client';

import { motion } from 'framer-motion';
import { Package, AlertTriangle, Plus, Search } from 'lucide-react';
import { useState } from 'react';

const inventoryItems = [
  { id: '1', name: 'Berbere Spice', quantity: 5, unit: 'KG', minQuantity: 10, cost: 350, supplier: 'Spice Kingdom', status: 'Low' },
  { id: '2', name: 'Chicken', quantity: 25, unit: 'KG', minQuantity: 15, cost: 280, supplier: 'Habesha Meats', status: 'OK' },
  { id: '3', name: 'Beef Tenderloin', quantity: 12, unit: 'KG', minQuantity: 10, cost: 450, supplier: 'Habesha Meats', status: 'OK' },
  { id: '4', name: 'Injera Flour', quantity: 8, unit: 'KG', minQuantity: 20, cost: 85, supplier: 'Fresh Farm Produce', status: 'Low' },
  { id: '5', name: 'Niter Kibbeh', quantity: 3, unit: 'KG', minQuantity: 5, cost: 520, supplier: 'Fresh Farm Produce', status: 'Critical' },
  { id: '6', name: 'Coffee Beans', quantity: 15, unit: 'KG', minQuantity: 10, cost: 680, supplier: 'Spice Kingdom', status: 'OK' },
  { id: '7', name: 'Olive Oil', quantity: 4, unit: 'LITER', minQuantity: 8, cost: 420, supplier: 'Fresh Farm Produce', status: 'Low' },
  { id: '8', name: 'Lamb', quantity: 18, unit: 'KG', minQuantity: 10, cost: 550, supplier: 'Habesha Meats', status: 'OK' },
];

export default function InventoryPage() {
  const [search, setSearch] = useState('');
  const filtered = inventoryItems.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()));
  const lowStock = inventoryItems.filter((i) => i.status !== 'OK').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search inventory..." className="pl-10 pr-4 py-2 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64" />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium">
            <Plus className="w-4 h-4" /> Add Item
          </button>
        </div>
      </div>

      {lowStock > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 p-4 rounded-xl bg-orange-50 border border-orange-200 text-orange-700">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">{lowStock} items are running low on stock. Consider restocking soon.</p>
        </motion.div>
      )}

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="text-left px-6 py-4 font-medium text-muted">Item</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Quantity</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Min Qty</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Cost/Unit</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Supplier</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Package className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">{item.quantity} {item.unit}</td>
                  <td className="px-6 py-4 text-muted">{item.minQuantity} {item.unit}</td>
                  <td className="px-6 py-4">{item.cost} ETB</td>
                  <td className="px-6 py-4 text-muted">{item.supplier}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.status === 'OK' ? 'bg-green-100 text-green-700' :
                      item.status === 'Low' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>{item.status}</span>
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
