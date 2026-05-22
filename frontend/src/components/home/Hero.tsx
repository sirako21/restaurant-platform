'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Star, Clock, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-accent/10 to-primary/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary">
              <Star className="w-4 h-4 fill-primary" />
              #1 Rated Restaurant in Addis Ababa
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Taste the
              <span className="block gradient-text">Art of Fine</span>
              Dining
            </h1>

            <p className="text-lg text-muted max-w-lg leading-relaxed">
              Experience an extraordinary culinary journey where traditional Ethiopian flavors
              meet modern gastronomy. Every dish tells a story.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white font-semibold hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                Explore Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/reservations"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-border text-foreground font-semibold hover:border-primary hover:text-primary transition-all duration-300"
              >
                Reserve a Table
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {[
                { icon: Star, label: '4.9 Rating', sublabel: '2000+ Reviews' },
                { icon: Clock, label: '30 Min', sublabel: 'Fast Delivery' },
                { icon: Truck, label: 'Free', sublabel: 'Delivery over 500 ETB' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{stat.label}</p>
                    <p className="text-xs text-muted">{stat.sublabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-8 rounded-full border-2 border-dashed border-secondary/20 animate-[spin_15s_linear_infinite_reverse]" />

              {/* Center plate */}
              <div className="absolute inset-16 rounded-full bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <span className="text-8xl">🍽️</span>
                  <p className="text-sm font-medium text-muted mt-4">Premium Cuisine</p>
                </div>
              </div>

              {/* Floating food cards */}
              {[
                { emoji: '🥘', name: 'Doro Wot', price: '350 ETB', top: '5%', right: '10%' },
                { emoji: '🥩', name: 'Kitfo', price: '420 ETB', bottom: '15%', right: '0%' },
                { emoji: '🥗', name: 'Beyaynetu', price: '280 ETB', bottom: '10%', left: '5%' },
                { emoji: '☕', name: 'Coffee', price: '120 ETB', top: '15%', left: '0%' },
              ].map((item, i) => (
                <motion.div
                  key={item.name}
                  className="absolute glass rounded-2xl p-3 shadow-lg"
                  style={{ top: item.top, bottom: item.bottom, left: item.left, right: item.right }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <p className="text-xs font-semibold">{item.name}</p>
                      <p className="text-xs text-primary font-bold">{item.price}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
