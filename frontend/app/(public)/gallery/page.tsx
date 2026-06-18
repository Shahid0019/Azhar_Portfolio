"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { photosAPI } from "@/lib/api/photos";
import { PhotoGrid } from "@/components/common/PhotoGrid";
import { ImageSlider } from "@/components/common/ImageSlider";
import { FloatingContact } from "@/components/common/FloatingContact";

interface Photo {
  _id: string;
  name: string;
  imageUrl: string;
}

export default function ArchivePage() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null); // State for the slider
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadAllPhotos = async () => {
      try {
        const data = await photosAPI.getPhotos();
        setPhotos(data || []);
      } catch (error) {
        console.error("[Frontend] Failed to load photos:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadAllPhotos();
  }, []);

  // Header Text Reveal GSAP
  useGSAP(() => {
    if (isLoading) return;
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
      }
    );
  }, { scope: pageRef, dependencies: [isLoading] });

  return (
    <div ref={pageRef} className="min-h-screen bg-background pb-24 relative overflow-hidden" style={{ paddingTop: "8rem" }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="space-y-4 max-w-3xl">
            <p className="reveal-text text-xs tracking-[0.4em] uppercase text-foreground/50 font-medium">The Archive</p>
            <h1 className="reveal-text text-5xl md:text-7xl lg:text-8xl font-thin tracking-tighter text-foreground leading-none">
              Complete <br />
              <span className="italic text-foreground/60 pr-4">Journal.</span>
            </h1>
          </div>
          <div className="flex flex-col items-start md:items-end gap-6 md:pb-4">
            <p className="reveal-text max-w-sm text-sm text-foreground/60 leading-relaxed font-light md:text-right">
              A comprehensive collection of narrative frames, textures, and visual studies.
            </p>
            {!isLoading && (
              <p className="reveal-text text-xs tracking-widest uppercase font-medium text-foreground/40">
                Displaying {photos.length} Frames
              </p>
            )}
          </div>
        </div>

        {/* Loading Skeletons OR Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[300px] md:auto-rows-[350px] gap-4 md:gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className={`bg-foreground/[0.02] rounded-lg animate-pulse ${i % 2 === 0 ? "md:col-span-7" : "md:col-span-5"}`} />
            ))}
          </div>
        ) : photos.length > 0 ? (
          <PhotoGrid photos={photos} onPhotoClick={(index) => setSelectedIndex(index)} />
        ) : (
          <div className="w-full py-32 flex items-center justify-center border border-foreground/10 rounded-sm">
            <p className="text-foreground/40 font-light tracking-widest uppercase text-sm">The archive is currently empty.</p>
          </div>
        )}
      </div>

      {/* Render Slider when an image is clicked */}
      {selectedIndex !== null && (
        <ImageSlider 
          photos={photos} 
          initialIndex={selectedIndex} 
          onClose={() => setSelectedIndex(null)} 
        />
      )}
      <FloatingContact/>
    </div>
  );
}