'use client';

import { motion } from 'framer-motion';
import {
  DollarSign, ShoppingBag, Users, TrendingUp, ArrowUpRight, ArrowDownRight,
  Clock, Package, CalendarDays, Star,
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { formatPrice } from '@/lib/utils';

const stats = [
  { title: 'Total Revenue', value: 284750, change: 12.5, icon: DollarSign, color: 'from-emerald-500 to-emerald-600', format: true },
  { title: "Today's Orders", value: 43, change: 8.2, icon: ShoppingBag, color: 'from-blue-500 to-blue-600', format: false },
  { title: 'Total Customers', value: 1842, change: 5.1, icon: Users, color: 'from-purple-500 to-purple-600', format: false },
  { title: 'Avg Order Value', value: 465, change: -2.3, icon: TrendingUp, color: 'from-orange-500 to-orange-600', format: true },
];

const revenueData = [
  { date: 'Mon', revenue: 28400, orders: 35 },
  { date: 'Tue', revenue: 32100, orders: 42 },
  { date: 'Wed', revenue: 29800, orders: 38 },
  { date: 'Thu', revenue: 36500, orders: 48 },
  { date: 'Fri', revenue: 42300, orders: 56 },
  { date: 'Sat', revenue: 51200, orders: 67 },
  { date: 'Sun', revenue: 48700, orders: 62 },
];

const ordersByType = [
  { name: 'Dine-In', value: 45, color: '#e63946' },
  { name: 'Delivery', value: 30, color: '#f4a261' },
  { name: 'Takeaway', value: 20, color: '#2a9d8f' },
  { name: 'QR Order', value: 5, color: '#6366f1' },
];

const recentOrders = [
  { id: 'ORD-A1B2C3', customer: 'Hana T.', items: 3, total: 850, status: 'Preparing', time: '5 min ago' },
  { id: 'ORD-D4E5F6', customer: 'Michael C.', items: 2, total: 620, status: 'Completed', time: '12 min ago' },
  { id: 'ORD-G7H8I9', customer: 'Sara K.', items: 5, total: 1340, status: 'Delivered', time: '25 min ago' },
  { id: 'ORD-J1K2L3', customer: 'Dawit B.', items: 1, total: 350, status: 'Pending', time: '32 min ago' },
  { id: 'ORD-M4N5O6', customer: 'Abebe K.', items: 4, total: 1120, status: 'Preparing', time: '45 min ago' },
];

const topItems = [
  { name: 'Doro Wot', orders: 156, revenue: 54600, rating: 4.9 },
  { name: 'Mixed Grill Platter', orders: 98, revenue: 76440, rating: 4.9 },
  { name: 'Kitfo', orders: 134, revenue: 56280, rating: 4.8 },
  { name: 'Tibs Special', orders: 112, revenue: 42560, rating: 4.8 },
  { name: 'Chocolate Lava Cake', orders: 89, revenue: 19580, rating: 4.9 },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Preparing: 'bg-orange-100 text-orange-700',
  Completed: 'bg-green-100 text-green-700',
  Delivered: 'bg-emerald-100 text-emerald-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-border bg-surface p-6 hover:shadow-lg hover:shadow-shadow-color transition-all"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted">{stat.title}</p>
                <p className="text-2xl font-bold mt-1">
                  {stat.format ? formatPrice(stat.value) : stat.value.toLocaleString()}
                </p>
              </div>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className={`flex items-center gap-1 mt-3 text-sm ${stat.change > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
              {stat.change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              <span className="font-medium">{Math.abs(stat.change)}%</span>
              <span className="text-muted">vs last week</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 rounded-2xl border border-border bg-surface p-6"
        >
          <h3 className="font-bold text-lg mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e63946" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#e63946" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted)" fontSize={12} />
              <YAxis stroke="var(--muted)" fontSize={12} />
              <Tooltip
                contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px' }}
                formatter={(value) => [formatPrice(Number(value)), 'Revenue']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#e63946" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Order types pie chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <h3 className="font-bold text-lg mb-4">Orders by Type</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={ordersByType}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {ordersByType.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {ordersByType.map((type) => (
              <div key={type.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                <span className="text-muted">{type.name}</span>
                <span className="font-medium ml-auto">{type.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Tables row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Recent Orders</h3>
            <a href="/admin/orders" className="text-sm text-primary hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{order.id}</p>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}>{order.status}</span>
                  </div>
                  <p className="text-xs text-muted">{order.customer} &middot; {order.items} items</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatPrice(order.total)}</p>
                  <p className="text-xs text-muted flex items-center gap-1"><Clock className="w-3 h-3" />{order.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Top items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-2xl border border-border bg-surface p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg">Top Menu Items</h3>
            <a href="/admin/menu" className="text-sm text-primary hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {topItems.map((item, i) => (
              <div key={item.name} className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-hover transition-colors">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-bold">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted">{item.orders} orders</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold">{formatPrice(item.revenue)}</p>
                  <p className="text-xs flex items-center gap-1 justify-end"><Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />{item.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: 'Active Orders', value: '12', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Today Reservations', value: '8', icon: CalendarDays, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { label: 'Low Stock Items', value: '5', icon: Package, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Pending Reviews', value: '15', icon: Star, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
        ].map((action) => (
          <div key={action.label} className="rounded-xl border border-border bg-surface p-5 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer">
            <div className={`w-12 h-12 rounded-xl ${action.bg} flex items-center justify-center`}>
              <action.icon className={`w-6 h-6 ${action.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold">{action.value}</p>
              <p className="text-xs text-muted">{action.label}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
