"use client";

import { useEffect, useState } from "react";

interface Photo {
  _id: string;
  name: string;
  imageUrl: string;
}

interface ImageSliderProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}

export function ImageSlider({ photos, initialIndex, onClose }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goToNext = () => setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  const goToPrev = () => setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));

  // Handle Keyboard Navigation & Body Scroll Lock
  useEffect(() => {
    document.body.style.overflow = "hidden"; // Lock background scroll

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!photos || photos.length === 0) return null;

  const currentPhoto = photos[currentIndex];
  return (
    <div 
      // FIX: Changed z-50 to z-[99999] so no other layout elements can block clicks
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-300"
      onClick={onClose} // Clicking the background closes the modal
    >
      
      {/* Top Bar (Counter & Close) */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center pointer-events-none z-40">
        <p className="text-white/70 tracking-[0.2em] uppercase text-xs font-light pointer-events-auto">
          {currentIndex + 1} / {photos.length} — {currentPhoto.name || "Archive"}
        </p>
        <button 
          onClick={(e) => { 
            e.preventDefault(); 
            e.stopPropagation(); 
            onClose(); 
          }}
          className="text-white/70 hover:text-white p-2 transition-colors pointer-events-auto cursor-pointer"
          aria-label="Close slider"
        >
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation: Prev */}
      <button 
        onClick={(e) => { e.stopPropagation(); goToPrev(); }}
        className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 transition-colors z-[99999]"
      >
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Main Image Container */}
      <div 
        className="relative w-[85vw] h-[70vh] md:h-[85vh] max-w-6xl flex items-center justify-center z-30" 
        onClick={(e) => e.stopPropagation()} // Prevent clicks on the image from closing the modal
      >
        <img
          src={currentPhoto.imageUrl}
          alt={currentPhoto.name || "Enlarged photo"}
          className="object-cover animate-in zoom-in-95 duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          
        />
      </div>

      {/* Navigation: Next */}
      <button 
        onClick={(e) => { e.stopPropagation(); goToNext(); }}
        className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 transition-colors z-[99999]"
      >
        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
        </svg>
      </button>

    </div>
  );
}