'use client';

import { useState, useEffect, useRef } from 'react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import logo from "@/public/assets/Concept1.png";
import { BookNowModal } from '../common/BookNowModel';
import { HomeIcon, ImageIcon, VideoIcon } from 'lucide-react';

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const navLinks = [
  { label: 'Home', href: '/', icon: <HomeIcon size={16} className="text-foreground/60" /> },
  { label: 'Gallery', href: '/gallery', icon: <ImageIcon size={16} className="text-foreground/60" /> },
  { label: 'Shoots', href: '/categories', icon: <VideoIcon size={16} className="text-foreground/60" /> },
];

// --- DESKTOP NAVIGATION COMPONENT ---
const DesktopNav = ({ pathname, onBookNow }: { pathname: string, onBookNow: () => void }) => (
  <nav className="hidden md:flex items-center gap-10"   
  style={{viewTransitionName: 'navbar'}}
  >
    {navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className={`text-xs tracking-widest uppercase transition-colors relative group ${
          pathname === link.href ? 'text-foreground font-medium' : 'text-foreground/60 hover:text-foreground'
        }`}
      >
        <div className="flex items-center gap-2">
          {link.icon}
          {link.label}
        </div>
        <span className={`absolute -bottom-2 left-0 h-[1px] bg-foreground transition-all duration-300 ${pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
      </Link>
    ))}
    <div className="border border-foreground/10 flex flex-col gap-6">
      <button onClick={onBookNow} className="w-fit cursor-pointer text-center px-2 py-1.5 text-foreground text-sm tracking-widest">
        Book a Shoot
      </button> 
    </div>
  </nav>
);

// --- MOBILE NAVIGATION COMPONENT ---
const MobileNav = ({ isOpen, onClose, tl, onBookNow }: { isOpen: boolean, onClose: () => void, tl: any, onBookNow: () => void }) => {
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    tl.current = gsap.timeline({ paused: true })
      .fromTo(mobileMenuRef.current, 
        { clipPath: 'inset(0% 0% 100% 0%)', display: 'none' },
        { clipPath: 'inset(0% 0% 0% 0%)', display: 'flex', duration: 0.5, ease: 'power4.inOut' }
      )
      .fromTo('.mobile-link', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.4 }, "-=0.4")
      .fromTo('.mobile-footer', { opacity: 0 }, { opacity: 1, duration: 0.5 }, "-=0.2");
  }, { scope: mobileMenuRef });

  useEffect(() => {
    isOpen ? tl.current?.play() : tl.current?.reverse();
  }, [isOpen]);

  return (
    <div ref={mobileMenuRef} className="fixed inset-0 z-40 bg-background flex flex-col  px-8" style={{ clipPath: 'inset(0% 0% 100% 0%)', display: 'none' }}>
      <nav className="flex flex-col gap-6 items-start mt-12">
        {navLinks.map((link, i) => (
          <div key={link.href} className="overflow-hidden">
            <Link href={link.href} onClick={onClose} className="mobile-link block text-4xl sm:text-6xl font-thin tracking-tight text-foreground hover:text-foreground/60 transition-colors">
              <span className="text-xs font-medium tracking-widest uppercase text-foreground/30 mr-4 align-top">0{i + 1}</span>
              <div className="flex items-center gap-2">
                {link.icon}
                {link.label}
              </div>
            </Link>
          </div>
        ))}
      </nav>
      <div className="mobile-footer absolute bottom-12 left-8 right-8 border-t border-foreground/10 pt-8 flex flex-col gap-6">
        <button 
          onClick={() => { 
            onClose(); // Triggers the reverse GSAP timeline immediately
            setTimeout(() => {
              onBookNow(); // Opens the modal after the nav has finished closing
            }, 500); 
          }} 
          className="w-full cursor text-center py-4 bg-foreground text-background text-xs tracking-widest uppercase font-medium"
        >
          Book a Shoot
        </button>
      </div>
    </div>
  );
};

// --- MAIN HEADER ---
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    gsap.fromTo(headerRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power2.out', force3D: true });
  }, { scope: headerRef });

  return (
    <>
      <header ref={headerRef} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 will-change-transform md:w-[calc(100%-5rem)] md:max-w-5xl mx-auto md:rounded-b-2xl mb-8 ${isScrolled ? 'bg-background/40 backdrop-blur-[2px] border-b border-foreground/10 py-2' : 'bg-transparent py-2'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="relative z-[60]"><Image src={logo} alt="Logo" width={40} height={40} className="h-10 w-10" priority /></Link>
          
          <DesktopNav pathname={pathname} onBookNow={() => setIsBookModalOpen(true)} />

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden z-[60] flex flex-col justify-center gap-1.5">
            <span className={`h-[1px] bg-foreground transition-all ${mobileMenuOpen ? 'w-6 rotate-45 translate-y-[7px]' : 'w-8'}`} />
            <span className={`h-[1px] bg-foreground transition-all ${mobileMenuOpen ? 'opacity-0' : 'w-6'}`} />
            <span className={`h-[1px] bg-foreground transition-all ${mobileMenuOpen ? 'w-6 -rotate-45 -translate-y-[7px]' : 'w-4'}`} />
          </button>
        </div>
      </header>

      <BookNowModal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} />
      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} tl={tl} onBookNow={() => setIsBookModalOpen(true)} />
    </>
  );
}