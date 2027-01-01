'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api';

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = {
  Dashboard: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),

  Grid: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),

  Tag: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),

  Inbox: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
    </svg>
  ),

  Image: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  ),

  LogOut: () => (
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
  ),
};

// ─── Top Bar Logout Button ────────────────────────────────────────────────────
function TopBarLogout() {
  const router = useRouter();

  const handleLogout = () => {
    apiClient.logout();
    router.push('/admin/login');
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 text-sm text-[#888] bg-transparent border border-[#2a2a2a] rounded-lg hover:bg-[#1a1a1a] hover:text-[#ddd] hover:border-[#3a3a3a] transition-all"
    >
      <Icon.LogOut />
      Log out
    </button>
  );
}

interface AdminLayoutWrapperProps {
  children: React.ReactNode;
}

export default function AdminLayoutWrapper({
  children,
}: AdminLayoutWrapperProps) {
  const pathname = usePathname();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icon.Dashboard, href: '/admin/dashboard' },
    { id: 'projects', label: 'Projects', icon: Icon.Grid, href: '/admin/projects' },
    { id: 'categories', label: 'Categories', icon: Icon.Tag, href: '/admin/categories' },
    { id: 'inquiries', label: 'Inquiries', icon: Icon.Inbox, href: '/admin/contacts' },
    { id: 'photos', label: 'Photos', icon: Icon.Image, href: '/admin/photos' },
  ];

  const getActiveNav = () => {
    if (pathname.includes('dashboard')) return 'dashboard';
    if (pathname.includes('projects')) return 'projects';
    if (pathname.includes('categories')) return 'categories';
    if (pathname.includes('contacts')) return 'inquiries';
    if (pathname.includes('photos')) return 'photos';
    return '';
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] font-sans text-[#e8e8e6] flex flex-col">
      {/* Top Bar */}
      <header className="flex justify-between items-center px-8 py-5 bg-[#111111] border-b border-[#1f1f1f] z-10">
        <div>
          <h1 className="text-lg font-semibold text-[#f0f0ee] tracking-tight">
            Portfolio Admin
          </h1>
        </div>
        <TopBarLogout />
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-[#0f0f0f] border-r border-[#1a1a1a] flex flex-col py-6 overflow-y-auto">
          <nav className="flex-1 flex flex-col gap-1 px-4 pb-6">
            {navItems.map((item) => {
              const isActive = getActiveNav() === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#1f1f1f] text-white border-l-[3px] border-[#e8a020] pl-[13px]'
                      : 'text-[#888] hover:bg-[#1a1a1a] hover:text-[#ccc]'
                  }`}
                >
                  <span className={isActive ? 'opacity-100' : 'opacity-60'}>
                    <item.icon />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="px-4 border-t border-[#1a1a1a]" />
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
