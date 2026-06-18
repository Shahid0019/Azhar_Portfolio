'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// ─── Icon Components ──────────────────────────────────────────────────────────
const SidebarIcons = {
  Home: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  
  Grid: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),

  Tag: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <circle cx="7" cy="7" r="0.5" fill="currentColor" />
    </svg>
  ),

  Image: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  ),

  Mail: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 4L12 15L2 4" />
    </svg>
  ),

  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),

  Close: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),

  Dashboard: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  ),

  Users: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),

  Inbox: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
    </svg>
  ),
};

interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  section: 'main' | 'admin';
}

interface SidebarProps {
  isAdmin?: boolean;
}

export function Sidebar({ isAdmin = false }: SidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    setIsMobileOpen(false);
  }, [pathname]);

  const publicNavItems: NavItem[] = [
    { id: 'home', label: 'Home', href: '/', icon: <SidebarIcons.Home />, section: 'main' },
    { id: 'projects', label: 'Projects', href: '/#projects', icon: <SidebarIcons.Grid />, section: 'main' },
    { id: 'gallery', label: 'Gallery', href: '/#gallery', icon: <SidebarIcons.Image />, section: 'main' },
    { id: 'contact', label: 'Contact', href: '/#contact', icon: <SidebarIcons.Mail />, section: 'main' },
  ];

  const adminNavItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', href: '/admin/dashboard', icon: <SidebarIcons.Dashboard />, section: 'admin' },
    { id: 'projects', label: 'Projects', href: '/admin/projects', icon: <SidebarIcons.Grid />, section: 'admin' },
    { id: 'categories', label: 'Categories', href: '/admin/categories', icon: <SidebarIcons.Tag />, section: 'admin' },
    { id: 'inquiries', label: 'Inquiries', href: '/admin/contacts', icon: <SidebarIcons.Inbox />, section: 'admin' },
    { id: 'photos', label: 'Photos', href: '/admin/photos', icon: <SidebarIcons.Image />, section: 'admin' },
  ];

  const navItems = isAdmin ? adminNavItems : publicNavItems;

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    if (href.includes('#')) {
      return false;
    }
    return pathname.includes(href.replace('/', ''));
  };

  if (!isMounted) return null;

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-[#1a1a1a] border border-[#2a2a2a] text-[#888] hover:text-[#ddd] transition-colors"
      >
        {isMobileOpen ? <SidebarIcons.Close /> : <SidebarIcons.Menu />}
      </button>

      {/* Overlay for Mobile */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-64 bg-[#0f0f0f] border-r border-[#1a1a1a] flex flex-col transition-transform duration-300 ease-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo/Title */}
        <div className="px-6 py-6 border-b border-[#1a1a1a]">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#e8a020] to-[#d4860f] flex items-center justify-center">
              <span className="text-white font-bold text-sm">C</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-[#f0f0ee] tracking-tight">
                {isAdmin ? 'Admin' : 'Cinema'}
              </h1>
              {!isAdmin && <p className="text-xs text-[#666]">Visuals</p>}
            </div>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 flex flex-col gap-1 px-3 py-6 overflow-y-auto">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'bg-gradient-to-r from-[#e8a020]/20 to-transparent text-[#e8a020] border-l-[3px] border-[#e8a020] pl-[13px]'
                    : 'text-[#888] hover:text-[#ccc] hover:bg-[#1a1a1a]'
                }`}
              >
                <span className={`flex-shrink-0 transition-opacity ${active ? 'opacity-100' : 'opacity-60'}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-3 py-6 border-t border-[#1a1a1a]">
          <div className="text-xs text-[#666] text-center">
            <p>© 2024 Obsidian Visuals</p>
          </div>
        </div>
      </aside>
    </>
  );
}
