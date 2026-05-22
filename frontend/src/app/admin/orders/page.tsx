'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Eye, Clock } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';

const orders = [
  { id: 'ORD-A1B2C3', customer: 'Hana Tessema', email: 'hana@example.com', items: 3, total: 850, status: 'Preparing', type: 'Dine-In', date: '2026-05-22T08:30:00', table: 5 },
  { id: 'ORD-D4E5F6', customer: 'Michael Chen', email: 'michael@example.com', items: 2, total: 620, status: 'Completed', type: 'Delivery', date: '2026-05-22T07:45:00', table: null },
  { id: 'ORD-G7H8I9', customer: 'Sara Kebede', email: 'sara@example.com', items: 5, total: 1340, status: 'Delivered', type: 'Delivery', date: '2026-05-22T07:15:00', table: null },
  { id: 'ORD-J1K2L3', customer: 'Dawit Bekele', email: 'dawit@example.com', items: 1, total: 350, status: 'Pending', type: 'Takeaway', date: '2026-05-22T06:50:00', table: null },
  { id: 'ORD-M4N5O6', customer: 'Abebe Kebede', email: 'abebe@example.com', items: 4, total: 1120, status: 'Preparing', type: 'Dine-In', date: '2026-05-21T20:30:00', table: 8 },
  { id: 'ORD-P7Q8R9', customer: 'Selam Haile', email: 'selam@example.com', items: 2, total: 480, status: 'Cancelled', type: 'Delivery', date: '2026-05-21T19:00:00', table: null },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Preparing: 'bg-orange-100 text-orange-700',
  Ready: 'bg-teal-100 text-teal-700',
  Completed: 'bg-green-100 text-green-700',
  Delivered: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = orders.filter((o) => {
    const matchesSearch = o.id.toLowerCase().includes(search.toLowerCase()) || o.customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Orders Management</h1>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search orders..." className="pl-10 pr-4 py-2 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64" />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="pl-10 pr-8 py-2 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none">
              {['All', 'Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Delivered', 'Cancelled'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="text-left px-6 py-4 font-medium text-muted">Order ID</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Customer</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Type</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Items</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Total</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Status</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Date</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4 font-medium">{order.id}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium">{order.customer}</p>
                      <p className="text-xs text-muted">{order.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">{order.type}</td>
                  <td className="px-6 py-4">{order.items}</td>
                  <td className="px-6 py-4 font-bold">{formatPrice(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>{order.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-muted">
                      <Clock className="w-3 h-3" />
                      {formatDate(order.date)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 rounded-lg hover:bg-surface-hover transition-colors" title="View order">
                      <Eye className="w-4 h-4" />
                    </button>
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
