'use client';

import Link from 'next/link';
import { ChefHat, MapPin, Phone, Mail, Clock, Globe, Share2, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">Addis Fine Dining</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Experience the finest Ethiopian and international cuisine in an elegant setting.
              Our master chefs blend traditional flavors with modern culinary techniques.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-surface-hover flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { href: '/menu', label: 'Our Menu' },
                { href: '/reservations', label: 'Reservations' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
                { href: '/orders', label: 'Track Order' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                Bole Road, Addis Ababa, Ethiopia
              </li>
              <li className="flex items-center gap-3 text-sm text-muted">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                +251-911-123456
              </li>
              <li className="flex items-center gap-3 text-sm text-muted">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                info@addisfinedining.com
              </li>
              <li className="flex items-center gap-3 text-sm text-muted">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                Daily: 8:00 AM - 11:00 PM
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Newsletter</h3>
            <p className="text-sm text-muted mb-4">Subscribe for special offers and updates.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <button
                type="submit"
                className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium hover:shadow-lg hover:shadow-primary/25 transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted">
          <p>&copy; {new Date().getFullYear()} Addis Fine Dining. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
