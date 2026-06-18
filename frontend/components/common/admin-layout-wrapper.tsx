'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';
import { Sidebar } from './sidebar';

// ─── Logout Icon ──────────────────────────────────────────────────────────────
const LogOutIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

interface AdminLayoutWrapperProps {
  children: React.ReactNode;
}

export function AdminLayoutWrapperNew({ children }: AdminLayoutWrapperProps) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      apiClient.logout();
      router.push('/admin/login');
    } catch (error) {
      console.error('[Frontend] Logout failed:', error);
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0d0d0d]">
      <Sidebar isAdmin={true} />
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <header className="flex justify-between items-center px-8 py-5 bg-[#111111] border-b border-[#1f1f1f] z-10">
          <div>
            <h1 className="text-lg font-semibold text-[#f0f0ee] tracking-tight">
              Portfolio Admin
            </h1>
          </div>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex items-center gap-2 px-4 py-2 text-sm text-[#888] bg-transparent border border-[#2a2a2a] rounded-lg hover:bg-[#1a1a1a] hover:text-[#ddd] hover:border-[#3a3a3a] transition-all disabled:opacity-50"
          >
            <LogOutIcon />
            {isLoggingOut ? 'Logging out...' : 'Log out'}
          </button>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
