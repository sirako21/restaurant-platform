'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

const tables = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  number: i + 1,
  capacity: i < 5 ? 2 : i < 10 ? 4 : i < 13 ? 6 : 8,
  status: ['Available', 'Occupied', 'Reserved', 'Available', 'Occupied', 'Available', 'Reserved', 'Available', 'Occupied', 'Available', 'Available', 'Occupied', 'Available', 'Reserved', 'Available'][i],
  floor: i < 10 ? 'Ground Floor' : 'Terrace',
}));

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  Available: { bg: 'bg-green-50 border-green-200', text: 'text-green-700', dot: 'bg-green-500' },
  Occupied: { bg: 'bg-red-50 border-red-200', text: 'text-red-700', dot: 'bg-red-500' },
  Reserved: { bg: 'bg-yellow-50 border-yellow-200', text: 'text-yellow-700', dot: 'bg-yellow-500' },
  Maintenance: { bg: 'bg-gray-50 border-gray-200', text: 'text-gray-700', dot: 'bg-gray-500' },
};

export default function TablesPage() {
  const availableCount = tables.filter((t) => t.status === 'Available').length;
  const occupiedCount = tables.filter((t) => t.status === 'Occupied').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Table Management</h1>
        <div className="flex gap-4 text-sm">
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-green-500" /> {availableCount} Available</span>
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> {occupiedCount} Occupied</span>
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500" /> {tables.filter((t) => t.status === 'Reserved').length} Reserved</span>
        </div>
      </div>

      {['Ground Floor', 'Terrace'].map((floor) => (
        <div key={floor}>
          <h2 className="text-lg font-semibold mb-4">{floor}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {tables.filter((t) => t.floor === floor).map((table, i) => {
              const config = statusConfig[table.status];
              return (
                <motion.div
                  key={table.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    'rounded-2xl border-2 p-5 text-center cursor-pointer hover:shadow-lg transition-all',
                    config.bg
                  )}
                >
                  <p className="text-2xl font-bold">{table.number}</p>
                  <p className="text-sm text-muted mt-1">{table.capacity} seats</p>
                  <div className={cn('flex items-center justify-center gap-1.5 mt-3 text-xs font-medium', config.text)}>
                    <span className={cn('w-2 h-2 rounded-full', config.dot)} />
                    {table.status}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
