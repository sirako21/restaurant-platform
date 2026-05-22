'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Globe, Bell, Shield, CreditCard, Palette } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'appearance', label: 'Appearance', icon: Palette },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-lg' : 'bg-surface-hover text-foreground hover:bg-border'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-border bg-surface p-6 space-y-6"
      >
        {activeTab === 'general' && (
          <>
            <h2 className="text-lg font-bold">Restaurant Information</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Restaurant Name</label>
                <input type="text" defaultValue="Addis Fine Dining" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input type="email" defaultValue="info@addisfinedining.com" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input type="tel" defaultValue="+251-911-123456" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Address</label>
                <input type="text" defaultValue="Bole Road, Addis Ababa" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Opening Time</label>
                <input type="time" defaultValue="08:00" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Closing Time</label>
                <input type="time" defaultValue="23:00" className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea rows={3} defaultValue="Experience the finest Ethiopian and international cuisine in an elegant setting." className="w-full px-4 py-3 rounded-xl bg-surface-hover border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
            </div>
          </>
        )}

        {activeTab === 'notifications' && (
          <>
            <h2 className="text-lg font-bold">Notification Preferences</h2>
            <div className="space-y-4">
              {['New orders', 'Reservations', 'Low inventory alerts', 'Customer reviews', 'Daily reports'].map((item) => (
                <label key={item} className="flex items-center justify-between p-4 rounded-xl bg-surface-hover">
                  <span className="text-sm font-medium">{item}</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-primary focus:ring-primary" />
                </label>
              ))}
            </div>
          </>
        )}

        {activeTab === 'security' && (
          <>
            <h2 className="text-lg font-bold">Security Settings</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-xl bg-surface-hover">
                <div>
                  <p className="text-sm font-medium">Two-Factor Authentication</p>
                  <p className="text-xs text-muted">Add an extra layer of security</p>
                </div>
                <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary" />
              </label>
              <label className="flex items-center justify-between p-4 rounded-xl bg-surface-hover">
                <div>
                  <p className="text-sm font-medium">Login Notifications</p>
                  <p className="text-xs text-muted">Get notified of new login attempts</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-primary focus:ring-primary" />
              </label>
            </div>
          </>
        )}

        {activeTab === 'payments' && (
          <>
            <h2 className="text-lg font-bold">Payment Gateways</h2>
            <div className="space-y-4">
              {[
                { name: 'Telebirr', desc: 'Ethiopian mobile payment', enabled: true },
                { name: 'Chapa', desc: 'Ethiopian payment gateway', enabled: true },
                { name: 'Stripe', desc: 'International payments', enabled: false },
                { name: 'Cash on Delivery', desc: 'Pay on arrival', enabled: true },
              ].map((gateway) => (
                <div key={gateway.name} className="flex items-center justify-between p-4 rounded-xl bg-surface-hover">
                  <div>
                    <p className="text-sm font-medium">{gateway.name}</p>
                    <p className="text-xs text-muted">{gateway.desc}</p>
                  </div>
                  <input type="checkbox" defaultChecked={gateway.enabled} className="w-4 h-4 rounded text-primary focus:ring-primary" />
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'appearance' && (
          <>
            <h2 className="text-lg font-bold">Theme & Appearance</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Primary Color</label>
                <div className="flex gap-3">
                  {['#e63946', '#2563eb', '#059669', '#7c3aed', '#ea580c'].map((color) => (
                    <button key={color} className="w-10 h-10 rounded-xl border-2 border-border hover:scale-110 transition-transform" style={{ backgroundColor: color }} />
                  ))}
                </div>
              </div>
              <label className="flex items-center justify-between p-4 rounded-xl bg-surface-hover">
                <div>
                  <p className="text-sm font-medium">Dark Mode Default</p>
                  <p className="text-xs text-muted">Use dark mode as default theme</p>
                </div>
                <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary" />
              </label>
            </div>
          </>
        )}

        <div className="pt-4 border-t border-border">
          <button
            onClick={() => toast.success('Settings saved successfully!')}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium hover:shadow-lg transition-all"
          >
            <Save className="w-4 h-4" /> Save Changes
          </button>
        </div>
      </motion.div>
    </div>
  );
}
