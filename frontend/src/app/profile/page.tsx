'use client';

import { motion } from 'framer-motion';
import { User, Mail, Phone, ShoppingBag, CalendarDays, Heart, Settings } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import { useAuthStore } from '@/store/authStore';

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <User className="w-16 h-16 text-muted/30 mx-auto mb-4" />
            <h2 className="text-2xl font-bold">Please Sign In</h2>
            <p className="text-muted mt-2">You need to be logged in to view your profile</p>
            <Link href="/login" className="inline-block mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-medium">
              Sign In
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-20 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Profile header */}
            <div className="rounded-2xl border border-border bg-surface p-8 text-center mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-4xl font-bold mx-auto">
                {user?.firstName?.charAt(0)}
              </div>
              <h1 className="text-2xl font-bold mt-4">{user?.firstName} {user?.lastName}</h1>
              <p className="text-muted">{user?.role}</p>
              <div className="flex items-center justify-center gap-6 mt-4 text-sm text-muted">
                <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{user?.email}</span>
                {user?.loyaltyPoints !== undefined && (
                  <span className="flex items-center gap-1"><Heart className="w-4 h-4 text-primary" />{user.loyaltyPoints} Points</span>
                )}
              </div>
            </div>

            {/* Quick links */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { href: '/orders', label: 'My Orders', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                { href: '/reservations', label: 'Reservations', icon: CalendarDays, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                { href: '#', label: 'Favorites', icon: Heart, color: 'text-red-500', bg: 'bg-red-500/10' },
                { href: '#', label: 'Settings', icon: Settings, color: 'text-gray-500', bg: 'bg-gray-500/10' },
              ].map((item) => (
                <Link key={item.label} href={item.href} className="rounded-xl border border-border bg-surface p-5 flex items-center gap-4 hover:shadow-lg transition-all">
                  <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                    <item.icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>

            {/* Profile form */}
            <div className="rounded-2xl border border-border bg-surface p-8 mt-8 space-y-6">
              <h2 className="text-lg font-bold">Edit Profile</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <input type="text" defaultValue={user?.firstName} className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input type="text" defaultValue={user?.lastName} className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <input type="email" defaultValue={user?.email} className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" readOnly />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <input type="tel" placeholder="+251-9XX-XXXXXX" className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                </div>
              </div>
              <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-medium hover:shadow-lg transition-all">
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
