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
          <div className="text-center text-foreground/60 py-24">Loading categories...</div>
        ) : error ? (
          <div className="text-center text-red-400 py-24">{error}</div>
        ) : categories.length === 0 ? (
          <div className="text-center text-foreground/60 py-24">No categories are available yet.</div>
        ) : (
          <CategoryGrid categories={categories} />
        )}
      </div>
    </div>
  );
}
