'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close the modal if clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={menuRef} className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      
      {/* The Popup Modal */}
      <div 
        className={`mb-4 w-72 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 shadow-2xl origin-bottom-right transition-all duration-300 ease-out ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="mb-4">
          <h3 className="text-zinc-100 font-medium text-sm tracking-widest uppercase">Get in touch</h3>
          <p className="text-zinc-500 text-xs mt-1">Select a platform to connect</p>
        </div>

        <ul className="flex flex-col gap-1 text-zinc-400">
          {/* Instagram */}
          <li>
            <Link
              href="https://www.instagram.com/azharehmad?igsh=OW1lOXlpa3d6cnk0&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800/50 hover:text-zinc-100 transition-all duration-300 group"
              aria-label="Instagram"
              onClick={() => setIsOpen(false)}
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span className="text-sm font-light">Instagram</span>
            </Link>
          </li>

          {/* YouTube */}
          <li>
            <Link
              href="https://youtube.com/@azharehmed?si=HfxyO5e-YzJT3Lrv"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800/50 hover:text-zinc-100 transition-all duration-300 group"
              aria-label="YouTube"
              onClick={() => setIsOpen(false)}
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2.5 7.1C2.3 7.8 2 9.4 2 12s.3 4.2.5 4.9a3 3 0 0 0 2.1 2.1C5.3 19.2 12 19.2 12 19.2s6.7 0 7.4-.2a3 3 0 0 0 2.1-2.1c.2-.7.5-2.3.5-4.9s-.3-4.2-.5-4.9a3 3 0 0 0-2.1-2.1C18.7 4.8 12 4.8 12 4.8s-6.7 0-7.4.2a3 3 0 0 0-2.1 2.1Z" />
                <path d="m10 15 5-3-5-3v6Z" />
              </svg>
              <span className="text-sm font-light">YouTube</span>
            </Link>
          </li>

          {/* WhatsApp */}
          <li>
            <Link
              href="https://wa.me/919797014877"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800/50 hover:text-zinc-100 transition-all duration-300 group"
              aria-label="WhatsApp"
              onClick={() => setIsOpen(false)}
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
              <span className="text-sm font-light">+91-9797014877</span>
            </Link>
          </li>

          {/* Email */}
          <li>
            <Link
              href="mailto:azharadmad2034@gmail.com"
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-800/50 hover:text-zinc-100 transition-all duration-300 group"
              aria-label="Email"
              onClick={() => setIsOpen(false)}
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span className="text-sm font-light">Email Studio</span>
            </Link>
          </li>
        </ul>
      </div>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 bg-zinc-100 text-zinc-950 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:scale-105 active:scale-95 transition-all duration-300"
        aria-label="Toggle Contact Menu"
      >
        {/* Animate between Message icon and Close (X) icon */}
        <div className="relative w-6 h-6 flex items-center justify-center">
          <svg 
            className={`absolute transition-all duration-300 ${isOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} 
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <svg 
            className={`absolute transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} 
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>
      </button>

    </div>
  );
}