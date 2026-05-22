'use client';

import { motion } from 'framer-motion';
import { Users, Plus, Mail, Phone } from 'lucide-react';

const staffMembers = [
  { id: '1', name: 'Admin User', role: 'Restaurant Manager', email: 'admin@addisfinedining.com', phone: '+251-911-000001', status: 'Active', avatar: '👨‍💼' },
  { id: '2', name: 'Dawit Bekele', role: 'Head Chef', email: 'chef@addisfinedining.com', phone: '+251-911-000002', status: 'Active', avatar: '👨‍🍳' },
  { id: '3', name: 'Sara Haile', role: 'Senior Waiter', email: 'waiter@addisfinedining.com', phone: '+251-911-000003', status: 'Active', avatar: '👩‍🍳' },
  { id: '4', name: 'Yonas Tadesse', role: 'Junior Chef', email: 'yonas@addisfinedining.com', phone: '+251-911-000004', status: 'Active', avatar: '👨‍🍳' },
  { id: '5', name: 'Meron Alemu', role: 'Cashier', email: 'meron@addisfinedining.com', phone: '+251-911-000005', status: 'On Leave', avatar: '👩' },
];

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Staff Management</h1>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium">
          <Plus className="w-4 h-4" /> Add Staff
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-surface p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">{staffMembers.filter((s) => s.status === 'Active').length}</p>
            <p className="text-xs text-muted">Active Staff</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-surface p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
            <Users className="w-6 h-6 text-purple-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">{staffMembers.length}</p>
            <p className="text-xs text-muted">Total Staff</p>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {staffMembers.map((member, i) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl border border-border bg-surface p-6 hover:shadow-lg transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-3xl">
                {member.avatar}
              </div>
              <div>
                <h3 className="font-bold">{member.name}</h3>
                <p className="text-sm text-muted">{member.role}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted">
                <Mail className="w-3.5 h-3.5" />{member.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Phone className="w-3.5 h-3.5" />{member.phone}
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {member.status}
              </span>
              <button className="text-sm text-primary hover:underline">View Details</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
