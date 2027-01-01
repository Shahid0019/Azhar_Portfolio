'use client';

import { Link } from 'next-view-transitions';
import React from 'react';

type Category = { _id: string; name: string; slug?: string };

export default function CategoryTabs({
  categories,
  activeCategory,
  setActiveCategory,
  viewAllHref,
}: {
  categories: Category[];
  activeCategory: string;
  setActiveCategory: (id: string) => void;
  viewAllHref: string;
}) {
  return (
    <div className="flex items-center gap-2 mt-2">
      <button
        onClick={() => setActiveCategory('all')}
        className={`px-5 py-2 text-xs tracking-widest uppercase cinematic-text border transition-all ${
          activeCategory === 'all'
            ? 'bg-foreground text-background border-foreground'
            : 'bg-transparent text-foreground border-foreground/40 hover:border-foreground/70'
        }`}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat._id}
          onClick={() => setActiveCategory(cat._id)}
          className={`px-5 py-2 text-xs tracking-widest uppercase cinematic-text border-t border-b border-r transition-all ${
            activeCategory === cat._id
              ? 'bg-foreground text-background border-foreground'
              : 'bg-transparent text-foreground border-foreground/40 hover:border-foreground/70'
          }`}
        >
          {cat.name}
        </button>
      ))}

      <Link
        href={viewAllHref}
        className="ml-2 inline-flex items-center px-4 py-2 text-xs tracking-widest uppercase cinematic-text rounded border border-foreground hover:bg-foreground/5"
      >
        View all videos
      </Link>
    </div>
  );
}
