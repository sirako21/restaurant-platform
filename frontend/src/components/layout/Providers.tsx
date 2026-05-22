'use client';

import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useThemeStore } from '@/store/themeStore';
import { useAuthStore } from '@/store/authStore';

export function Providers({ children }: { children: React.ReactNode }) {
  const { isDark } = useThemeStore();
  const { fetchUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: isDark ? '#1a1a2e' : '#ffffff',
            color: isDark ? '#e5e5e5' : '#1a1a2e',
            borderRadius: '12px',
            border: `1px solid ${isDark ? '#2d2d44' : '#e5e7eb'}`,
          },
        }}
      />
    </>
  );
}
