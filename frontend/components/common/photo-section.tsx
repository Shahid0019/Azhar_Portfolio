"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { photosAPI } from "@/lib/api/photos";
import { PhotoGrid } from "./PhotoGrid";
import { ImageSlider } from "./ImageSlider";

// Safely register GSAP plugins for Next.js SSR
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface Photo {
  _id: string;
  name: string;
  imageUrl: string;
  description?: string;
  createdAt?: string;
}

// Helper to create an asymmetrical, editorial magazine layout
const getEditorialGridClass = (index: number) => {
  const pattern = [
    "md:col-span-7 md:row-span-2", // Large hero feature
    "md:col-span-5 md:row-span-1", // Top right portrait
    "md:col-span-5 md:row-span-1", // Bottom right square-ish
    "md:col-span-4 md:row-span-1", // Bottom left portrait
    "md:col-span-8 md:row-span-1", // Bottom right wide landscape
  ];
  return pattern[index % pattern.length];
};

export function PhotosSection() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null); // State for the slider

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const data = await photosAPI.getPhotos();
        // Limit to 5 for the initial bento preview grid
        setPhotos(data ? data.slice(0, 5) : []);
      } catch (error) {
        console.error("[Frontend] Failed to load photos:", error);
        setPhotos([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadPhotos();
  }, []);

  useGSAP(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      // 1. Text Entry Animation
      gsap.fromTo(
        ".reveal-text",
        { y: 50, opacity: 0, clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        {
          y: 0,
          opacity: 1,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.5,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      // 2. Image Container Reveal (The dramatic curtain wipe)
      gsap.fromTo(
        ".img-container",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.8,
          stagger: 0.15,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".editorial-grid",
            start: "top 80%",
          },
        }
      );

      // 3. Inner Image Parallax (Creates physical depth on scroll)
      gsap.utils.toArray<HTMLImageElement>(".parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { y: "-20%" }, // Start slightly pulled up
          {
            y: "20%",  // Push down as you scroll past
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, { scope: sectionRef, dependencies: [isLoading, photos] });

  return (
    <section id="photos" ref={sectionRef} className="py-16 md:py-24 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="space-y-4">
            <p className="reveal-text text-xs tracking-[0.4em] uppercase text-foreground/50 font-medium">
              The Archive
            </p>
            <h2 className="reveal-text text-5xl md:text-6xl lg:text-8xl font-thin tracking-tighter text-foreground leading-none">
              Selected <br />
              <span className="italic text-foreground/60 pr-4">Works.</span>
            </h2>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-6 md:pb-4">
            <p className="reveal-text max-w-sm text-sm text-foreground/60 leading-relaxed font-light md:text-right">
              Exploring narrative through light, shadow, and composition. 
              A curated selection of cinematic moments and visual studies.
            </p>
            
            {/* Minimalist Navigation Button */}
            <Link href="/gallery" className="reveal-text group flex items-center gap-3 text-sm tracking-widest uppercase font-medium text-foreground hover:text-foreground/70 transition-colors">
              <span className="relative overflow-hidden pb-1">
                View Full Journal
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-foreground transform origin-left transition-transform duration-300 group-hover:scale-x-0" />
              </span>
              <span className="w-8 h-[1px] bg-foreground group-hover:w-12 transition-all duration-300 relative">
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-r border-t border-foreground rotate-45 transform origin-center transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>

        {/* Dynamic Grid Rendering */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[300px] md:auto-rows-[350px] gap-4 md:gap-6">
            {[0, 1, 2, 3, 4].map((i) => (
              <div 
                key={i} 
                className={`${getEditorialGridClass(i)} bg-foreground/[0.02] rounded-lg animate-pulse`}
              />
            ))}
          </div>
        ) : photos.length > 0 ? (
        <PhotoGrid photos={photos} onPhotoClick={(index) => setSelectedIndex(index)} />
        ) : (
          <div className="w-full h-64 flex items-center justify-center border border-foreground/10">
            <p className="text-foreground/40 font-light tracking-widest uppercase text-sm">
              The archive is currently empty.
            </p>
          </div>
        )}

      </div>
     {selectedIndex !== null && (
    <ImageSlider 
      photos={photos} 
      initialIndex={selectedIndex} 
      onClose={() => setSelectedIndex(null)} 
    />
  )}
    </section>
  );
}