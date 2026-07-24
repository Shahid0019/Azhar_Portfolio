"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "next-view-transitions";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { apiClient } from "@/lib/api";
import { CategoryCard } from "../common/category-list";

// Safely register plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface Category {
  _id: string;
  name: string;
  slug: string;
  thumbnailUrl?: string;
  description?: string;
}

export function Projects() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await apiClient.categories.getCategories();
        setCategories(data || []);
      } catch (error) {
        console.error("[Frontend] Error loading categories:", error);
        setCategories([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Limit total loaded categories to 6 for the preview grid
  const previewCategories = useMemo(() => {
    return categories.slice(0, 6);
  }, [categories]);

  // Handle active filter logic
  const displayedCategories = useMemo<Category[]>(() => {
    if (activeCategory === "All") {
      return previewCategories;
    }
    return previewCategories.filter((category) => category.name === activeCategory);
  }, [previewCategories, activeCategory]);

  useGSAP(() => {
    if (isLoading) return;

    gsap.fromTo(
      ".reveal-el",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, { scope: sectionRef, dependencies: [displayedCategories, isLoading] });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-16 md:py-24 bg-background relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header - Made explicitly clear what this section is */}
        <div className="mb-16 md:mb-20">
          <div className="max-w-3xl">
            <p className="reveal-el text-xs tracking-[0.3em] uppercase text-foreground/50 font-medium mb-4">
              The Film Archive
            </p>
            <h2 className="reveal-el text-4xl md:text-5xl lg:text-6xl font-light tracking-tight text-foreground leading-tight mb-2">
              Browse cinematic work by <span className="text-foreground/50 italic">category.</span>
            </h2>
            <p className="reveal-el text-foreground/60 font-light text-lg max-w-xl">
              Select a category below to explore specific campaigns, narratives, and visual studies.
            </p>
          </div>
        </div>


        {/* Grid - Standardized aspect ratio for immediate visual parsing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {isLoading ? (
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="w-full aspect-[4/3] bg-foreground/[0.03] rounded-sm animate-pulse"
              />
            ))
          ) : displayedCategories.length === 0 ? (
            <div className="col-span-full py-24 text-center border border-foreground/10 rounded-sm">
              <p className="text-foreground/50 tracking-widest uppercase text-sm font-light">
                No categories available at the moment.
              </p>
            </div>
          ) : (
            displayedCategories.map((category) => (
          
              <CategoryCard key={category._id} category={category} />
            ))
          )}
        </div>

        {/* View All Categories Button */}
        {!isLoading && categories.length > 0 && (
          <div className="reveal-el mt-16 flex justify-center">
            <Link
              href="/categories"
              className="group inline-flex items-center gap-4 bg-foreground text-background px-8 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300 hover:scale-105 hover:bg-foreground/90 shadow-lg shadow-foreground/5"
            >
              View All Categories
              <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}