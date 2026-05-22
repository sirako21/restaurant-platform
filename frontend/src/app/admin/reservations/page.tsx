'use client';

import { motion } from 'framer-motion';
import { CalendarDays, Users, Clock, Check, X as XIcon } from 'lucide-react';

const reservations = [
  { id: '1', name: 'Hana Tessema', phone: '+251-911-111111', date: '2026-05-22', time: '19:00', guests: 4, status: 'Confirmed', table: 5 },
  { id: '2', name: 'Michael Chen', phone: '+251-911-222222', date: '2026-05-22', time: '20:00', guests: 2, status: 'Pending', table: null },
  { id: '3', name: 'Sara Kebede', phone: '+251-911-333333', date: '2026-05-22', time: '19:30', guests: 6, status: 'Confirmed', table: 12 },
  { id: '4', name: 'Dawit Bekele', phone: '+251-911-444444', date: '2026-05-23', time: '13:00', guests: 3, status: 'Pending', table: null },
  { id: '5', name: 'Selam Haile', phone: '+251-911-555555', date: '2026-05-23', time: '20:30', guests: 8, status: 'Confirmed', table: 14 },
];

const statusColors: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-700',
  Confirmed: 'bg-green-100 text-green-700',
  Seated: 'bg-blue-100 text-blue-700',
  Completed: 'bg-gray-100 text-gray-700',
  Cancelled: 'bg-red-100 text-red-700',
};

export default function ReservationsAdmin() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reservations</h1>
        <div className="flex items-center gap-2 text-sm text-muted">
          <CalendarDays className="w-4 h-4" />
          Today: {new Date().toLocaleDateString()}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Today', value: 3, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Pending', value: 2, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
          { label: 'Confirmed', value: 3, color: 'text-green-500', bg: 'bg-green-500/10' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-surface p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
              <CalendarDays className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-border bg-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="text-left px-6 py-4 font-medium text-muted">Guest</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Date & Time</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Party Size</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Table</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Status</th>
                <th className="text-left px-6 py-4 font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id} className="border-b border-border hover:bg-surface-hover/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-muted">{r.phone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarDays className="w-3.5 h-3.5 text-muted" />{r.date}
                      <Clock className="w-3.5 h-3.5 text-muted ml-2" />{r.time}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-muted" />{r.guests}</div>
                  </td>
                  <td className="px-6 py-4">{r.table ? `Table ${r.table}` : <span className="text-muted">Unassigned</span>}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-1">
                      <button className="p-2 rounded-lg hover:bg-green-50 text-green-500" title="Confirm"><Check className="w-4 h-4" /></button>
                      <button className="p-2 rounded-lg hover:bg-red-50 text-red-500" title="Cancel"><XIcon className="w-4 h-4" /></button>
                    </div>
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
