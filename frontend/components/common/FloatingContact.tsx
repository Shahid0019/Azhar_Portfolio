'use client';

import { useState, useRef, useEffect } from 'react';
import { Link } from 'next-view-transitions';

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
    // REMOVED: flex, flex-col, items-end. The container now only hugs the button.
    <div ref={menuRef} className="fixed bottom-6 right-6 z-20">
      
      {/* The Popup Modal */}
      <div 
        // ADDED: absolute, bottom-full, right-0, mb-4. This positions it exactly above the button without stretching the parent.
        className={`absolute bottom-full right-0 mb-4 w-64 bg-zinc-950/85 backdrop-blur-2xl border border-zinc-800/60 rounded-3xl p-5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] origin-bottom-right transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-90 translate-y-8 pointer-events-none'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="mb-4 px-2">
          <h3 className="text-zinc-100 font-semibold text-sm tracking-wide">Let's Talk</h3>
          <p className="text-zinc-500 text-xs mt-0.5">Choose how you'd like to connect.</p>
        </div>

        <ul className="flex flex-col gap-1.5">
          {/* WhatsApp */}
          <li>
            <Link
              href="https://wa.me/919797014877"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-800/40 text-zinc-400 hover:text-zinc-100 transition-all duration-300 group outline-none focus:ring-2 focus:ring-zinc-600"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1} // Prevents keyboard users from tabbing into invisible links
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800/50 group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-colors duration-300">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
              </div>
              <span className="text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">WhatsApp</span>
            </Link>
          </li>

          {/* Phone */}
          <li>
            <a
              href="tel:+919797014877"
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-800/40 text-zinc-400 hover:text-zinc-100 transition-all duration-300 group outline-none focus:ring-2 focus:ring-zinc-600"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800/50 group-hover:bg-blue-500/10 group-hover:text-blue-400 transition-colors duration-300">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <span className="text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">Call Now</span>
            </a>
          </li>

          {/* Email */}
          <li>
            <a
              href="mailto:azharadmad2034@gmail.com"
              className="flex items-center gap-3 p-3 rounded-2xl hover:bg-zinc-800/40 text-zinc-400 hover:text-zinc-100 transition-all duration-300 group outline-none focus:ring-2 focus:ring-zinc-600"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-800/50 group-hover:bg-rose-500/10 group-hover:text-rose-400 transition-colors duration-300">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </div>
              <span className="text-sm font-medium group-hover:translate-x-1 transition-transform duration-300">Send an Email</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center justify-center w-14 h-14 bg-zinc-100 text-zinc-950 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.3)] hover:scale-105 hover:bg-white active:scale-95 transition-all duration-300 outline-none focus:ring-4 focus:ring-zinc-100/30"
        aria-expanded={isOpen}
        aria-label="Toggle Contact Menu"
      >
        <div className="relative w-6 h-6 flex items-center justify-center">
          {/* Message Icon */}
          <svg 
            className={`absolute transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'}`} 
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          {/* Close (X) Icon */}
          <svg 
            className={`absolute transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'}`} 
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