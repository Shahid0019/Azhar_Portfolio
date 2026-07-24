'use client';

import { useRef, useState, useMemo } from 'react';
import { Link } from 'next-view-transitions';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Safely register plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface CategoryItem {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  thumbnailUrl?: string;
}

interface CategoryCardProps {
  category: CategoryItem;
}

// --- 1. THE CATEGORY CARD ---
export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category._id}`}
      className="category-card group block relative overflow-hidden bg-black rounded-sm aspect-[4/5] cursor-pointer"
    >
      <Image
        src={category.thumbnailUrl || '/placeholder.jpg'}
        alt={category.name}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out will-change-transform"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-500 pointer-events-none" />

      <div className="absolute inset-0 p-8 flex flex-col justify-end pointer-events-none">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <p className="text-white/50 text-[10px] tracking-[0.35em] uppercase font-medium mb-3 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-white/30" />
            {category.slug}
          </p>

          <h3 className="text-3xl md:text-4xl font-light text-white mb-3 tracking-wide drop-shadow-md">
            {category.name}
          </h3>
          
          <p className="text-sm text-white/70 font-light line-clamp-2 max-w-[90%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {category.description || 'Explore curated projects and visual narratives within this category.'}
          </p>
        </div>
      </div>
    </Link>
  );
}

// --- 2. THE GRID WITH FILTERS ---
interface CategoryGridProps {
  categories: CategoryItem[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Filter and Sort Logic
  const filteredAndSortedCategories = useMemo(() => {
    let result = [...categories];

    // Search Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (cat) => 
          cat.name.toLowerCase().includes(query) || 
          cat.description?.toLowerCase().includes(query)
      );
    }

    // Sort Filter
    result.sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });

    return result;
  }, [categories, searchQuery, sortOrder]);

  // GSAP Animations (Re-runs when filtered list changes)
  useGSAP(() => {
    if (!filteredAndSortedCategories.length) return;

    gsap.fromTo(
      '.category-card',
      { opacity: 0, y: 30, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
        },
      }
    );
  }, { scope: gridRef, dependencies: [filteredAndSortedCategories] });

  return (
    <div className="w-full">
      
      {/* FILTER BAR */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-foreground/10 pb-6">
        
        {/* Search Input */}
        <div className="relative w-full md:max-w-xs group">
          <input
            type="text"
            placeholder="Search Categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-b border-foreground/20 px-0 py-2 text-foreground text-sm tracking-widest uppercase placeholder-foreground/30 focus:outline-none focus:border-foreground transition-colors"
          />
          <svg 
            className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30 group-focus-within:text-foreground transition-colors" 
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-4">
          <span className="text-[10px] tracking-widest uppercase text-foreground/40 font-semibold">Sort By:</span>
          <button
            onClick={() => setSortOrder('asc')}
            className={`text-xs tracking-widest uppercase transition-all duration-300 ${
              sortOrder === 'asc' ? 'text-foreground font-medium border-b border-foreground' : 'text-foreground/40 hover:text-foreground'
            }`}
          >
            A-Z
          </button>
          <span className="text-foreground/20">/</span>
          <button
            onClick={() => setSortOrder('desc')}
            className={`text-xs tracking-widest uppercase transition-all duration-300 ${
              sortOrder === 'desc' ? 'text-foreground font-medium border-b border-foreground' : 'text-foreground/40 hover:text-foreground'
            }`}
          >
            Z-A
          </button>
        </div>
      </div>

      {/* CATEGORY GRID */}
      <div ref={gridRef} className="min-h-[50vh]">
        {filteredAndSortedCategories.length === 0 ? (
          // Empty State
          <div className="w-full py-32 flex flex-col items-center justify-center border border-dashed border-foreground/20 bg-foreground/[0.01]">
            <p className="text-foreground/60 tracking-widest uppercase text-sm font-light mb-4 text-center">
              No categories match your search.
            </p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-xs tracking-widest uppercase border-b border-foreground text-foreground pb-1 transition-opacity hover:opacity-70"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredAndSortedCategories.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}