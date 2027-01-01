'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';
import { CategoryGrid } from '@/components/common/category-list';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await apiClient.categories.getCategories();
        setCategories(data || []);
        console.log('Loaded categories:', data);
      } catch (err: any) {
        console.error('[Frontend] Error loading categories:', err);
        setError(err?.message || 'Unable to load categories');
      } finally {
        setIsLoading(false);
      }
    };

    loadCategories();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <p className="text-xs tracking-[0.25em] uppercase text-foreground/50 cinematic-text mb-3">
            Categories
          </p>
          <h1 className="text-6xl md:text-7xl font-light cinematic-text leading-tight">
            Explore all categories
          </h1>
          <p className="mt-4 max-w-2xl text-base text-foreground/70">
            Browse every storytelling style and find the category that fits your next visual project.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-full aspect-[4/5] rounded-sm bg-foreground/[0.03] animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="w-full py-32 flex flex-col items-center justify-center border border-dashed border-foreground/20 bg-foreground/[0.01]">
            <p className="text-gray-400 tracking-widest uppercase text-sm font-light mb-4 text-center">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="text-xs tracking-widest uppercase border-b border-foreground text-foreground pb-1 transition-opacity hover:opacity-70"
            >
              Try Again
            </button>
          </div>
        ) : categories.length === 0 ? (
          <div className="w-full py-32 flex items-center justify-center border border-dashed border-foreground/20 bg-foreground/[0.01]">
            <p className="text-foreground/40 font-light tracking-widest uppercase text-sm">
              The categories list is currently empty..
            </p>
          </div>
        ) : (
          <CategoryGrid categories={categories} />
        )}
      </div>
    </div>
  );
}
