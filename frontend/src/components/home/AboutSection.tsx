'use client';

import { motion } from 'framer-motion';
import { Award, Users, Coffee, Heart } from 'lucide-react';

const stats = [
  { icon: Award, value: '15+', label: 'Years of Excellence' },
  { icon: Users, value: '50K+', label: 'Happy Customers' },
  { icon: Coffee, value: '200+', label: 'Menu Items' },
  { icon: Heart, value: '98%', label: 'Satisfaction Rate' },
];

export default function AboutSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background to-surface" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 flex items-center justify-center aspect-square">
                  <span className="text-6xl">👨‍🍳</span>
                </div>
                <div className="rounded-2xl glass p-6 text-center">
                  <p className="text-3xl font-bold gradient-text">15+</p>
                  <p className="text-sm text-muted mt-1">Years of Excellence</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl glass p-6 text-center">
                  <p className="text-3xl font-bold gradient-text">50K+</p>
                  <p className="text-sm text-muted mt-1">Happy Customers</p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-accent/20 to-primary/20 p-8 flex items-center justify-center aspect-square">
                  <span className="text-6xl">🍽️</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Story</span>
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              A Legacy of <span className="gradient-text">Culinary Excellence</span>
            </h2>
            <p className="text-muted leading-relaxed">
              Founded in 2009, Addis Fine Dining has been at the forefront of Ethiopian gastronomy.
              We blend centuries-old traditions with contemporary techniques to create unforgettable
              dining experiences.
            </p>
            <p className="text-muted leading-relaxed">
              Our master chefs source the finest local ingredients, from the spice markets of Merkato
              to the fertile highlands of Ethiopia. Every dish is crafted with passion, precision,
              and a deep respect for our culinary heritage.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3 p-4 rounded-xl glass">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">{stat.value}</p>
                    <p className="text-xs text-muted">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
