'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Users, MessageSquare, ChefHat, Check } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/cart/CartDrawer';
import toast from 'react-hot-toast';

export default function ReservationsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    date: '', time: '', partySize: '2', name: '', email: '', phone: '', note: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Reservation request submitted!');
  };

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="pt-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl font-bold">
              Reserve a <span className="gradient-text">Table</span>
            </h1>
            <p className="text-muted mt-4 max-w-2xl mx-auto">
              Book your table for an unforgettable dining experience. We look forward to welcoming you.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              {submitted ? (
                <div className="rounded-2xl border border-border bg-surface p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold">Reservation Submitted!</h2>
                  <p className="text-muted mt-2">We&apos;ll confirm your reservation shortly via email and phone.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ date: '', time: '', partySize: '2', name: '', email: '', phone: '', note: '' }); }}
                    className="mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-medium"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-surface p-8 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Date</label>
                      <div className="relative">
                        <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" required />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Time</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                        <select value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none" required>
                          <option value="">Select time</option>
                          {['12:00', '12:30', '13:00', '13:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'].map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Party Size</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                      <select value={form.partySize} onChange={(e) => setForm({ ...form, partySize: e.target.value })} className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name</label>
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone</label>
                      <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+251-9XX-XXXXXX" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" required />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Special Requests</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-3 w-5 h-5 text-muted" />
                      <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} rows={3} placeholder="Any dietary requirements or special occasions?" className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
                    </div>
                  </div>

                  <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all">
                    Reserve Table
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              <div className="rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 flex items-center justify-center">
                <div className="text-center">
                  <ChefHat className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-2xl font-bold">Fine Dining Experience</h3>
                  <p className="text-muted mt-2 max-w-sm">Every table is curated for a memorable experience</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Opening Hours', value: '8 AM - 11 PM', icon: Clock },
                  { label: 'Max Party Size', value: '12 Guests', icon: Users },
                ].map((info) => (
                  <div key={info.label} className="rounded-xl glass p-5 text-center">
                    <info.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="font-bold">{info.value}</p>
                    <p className="text-xs text-muted mt-1">{info.label}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-border bg-surface p-6">
                <h3 className="font-bold mb-3">Reservation Policy</h3>
                <ul className="space-y-2 text-sm text-muted">
                  <li>&#x2022; Reservations can be made up to 30 days in advance</li>
                  <li>&#x2022; Please arrive within 15 minutes of your reserved time</li>
                  <li>&#x2022; For parties over 8, please call us directly</li>
                  <li>&#x2022; Cancellations should be made 2 hours in advance</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
