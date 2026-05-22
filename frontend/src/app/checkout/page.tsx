'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, Banknote, MapPin, Phone, ArrowLeft, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/lib/utils';
import toast from 'react-hot-toast';

const paymentMethods = [
  { id: 'telebirr', name: 'Telebirr', icon: Wallet, description: 'Pay with Telebirr mobile wallet' },
  { id: 'chapa', name: 'Chapa', icon: CreditCard, description: 'Pay with Chapa payment gateway' },
  { id: 'cash', name: 'Cash on Delivery', icon: Banknote, description: 'Pay when your order arrives' },
];

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('telebirr');
  const [orderType, setOrderType] = useState<'DELIVERY' | 'TAKEAWAY'>('DELIVERY');
  const [coupon, setCoupon] = useState('');
  const total = subtotal();
  const tax = total * 0.15;
  const deliveryFee = orderType === 'DELIVERY' ? 50 : 0;
  const grandTotal = total + tax + deliveryFee;

  const handlePlaceOrder = () => {
    toast.success('Order placed successfully! You will receive a confirmation shortly.');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="pt-20 min-h-screen flex items-center justify-center">
          <div className="text-center">
            <span className="text-6xl block mb-4">🛒</span>
            <h2 className="text-2xl font-bold">Your cart is empty</h2>
            <p className="text-muted mt-2">Add some dishes before checking out</p>
            <Link href="/menu" className="inline-block mt-6 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-medium">
              Browse Menu
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/menu" className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Menu
          </Link>

          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left - Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Order type */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="font-bold text-lg mb-4">Order Type</h2>
                <div className="grid grid-cols-2 gap-4">
                  {(['DELIVERY', 'TAKEAWAY'] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setOrderType(type)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${orderType === type ? 'border-primary bg-primary/5' : 'border-border hover:border-muted'}`}
                    >
                      <p className="font-semibold">{type === 'DELIVERY' ? '🚗 Delivery' : '🏪 Takeaway'}</p>
                      <p className="text-xs text-muted mt-1">{type === 'DELIVERY' ? 'Delivered to your address' : 'Pick up at restaurant'}</p>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Delivery address */}
              {orderType === 'DELIVERY' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-surface p-6 space-y-4">
                  <h2 className="font-bold text-lg">Delivery Address</h2>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <input type="text" placeholder="Enter your delivery address" className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                    <input type="tel" placeholder="Contact phone number" className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                </motion.div>
              )}

              {/* Payment method */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-surface p-6">
                <h2 className="font-bold text-lg mb-4">Payment Method</h2>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setPaymentMethod(method.id)}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${paymentMethod === method.id ? 'border-primary bg-primary/5' : 'border-border hover:border-muted'}`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <method.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{method.name}</p>
                        <p className="text-xs text-muted">{method.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right - Order summary */}
            <div>
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-surface p-6 sticky top-24 space-y-4">
                <h2 className="font-bold text-lg">Order Summary</h2>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{item.image || '🍽️'}</span>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-xs text-muted">x{item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex gap-2 mb-4">
                    <input type="text" value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" className="flex-1 px-4 py-2.5 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    <button className="px-4 py-2.5 rounded-xl bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-all">Apply</button>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted">Subtotal</span><span>{formatPrice(total)}</span></div>
                    <div className="flex justify-between"><span className="text-muted">Tax (15%)</span><span>{formatPrice(tax)}</span></div>
                    {orderType === 'DELIVERY' && (
                      <div className="flex justify-between"><span className="text-muted">Delivery Fee</span><span>{formatPrice(deliveryFee)}</span></div>
                    )}
                    <div className="flex justify-between font-bold text-base pt-2 border-t border-border">
                      <span>Total</span>
                      <span className="text-primary">{formatPrice(grandTotal)}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all"
                >
                  Place Order — {formatPrice(grandTotal)}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted">
                  <ShieldCheck className="w-4 h-4" />
                  Secure checkout — your data is protected
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
