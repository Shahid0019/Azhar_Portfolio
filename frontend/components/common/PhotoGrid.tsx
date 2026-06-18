"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface Photo {
  _id: string;
  name: string;
  imageUrl: string;
}

interface PhotoGridProps {
  photos: Photo[];
  onPhotoClick: (index: number) => void;
}

const getEditorialGridClass = (index: number) => {
  const pattern = [
    "md:col-span-7 md:row-span-2",
    "md:col-span-5 md:row-span-1",
    "md:col-span-5 md:row-span-1",
    "md:col-span-4 md:row-span-1",
    "md:col-span-8 md:row-span-1",
  ];
  return pattern[index % pattern.length];
};

export function PhotoGrid({ photos, onPhotoClick }: PhotoGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Curtain Reveal
      gsap.fromTo(".img-container",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.5,
          stagger: 0.1,
          ease: "power3.inOut",
          scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
        }
      );

      // Parallax Effect
      gsap.utils.toArray<HTMLImageElement>(".parallax-img").forEach((img) => {
        gsap.fromTo(img,
          { y: "-10%" },
          {
            y: "10%",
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
    }, gridRef);

    return () => ctx.revert();
  }, { scope: gridRef, dependencies: [photos] });

  return (
    <div ref={gridRef} className="editorial-grid grid grid-cols-1 md:grid-cols-12 auto-rows-[300px] md:auto-rows-[350px] gap-4 md:gap-6">
      {photos.map((photo, index) => (
        <button
          key={photo._id}
          onClick={() => onPhotoClick(index)}
          className={`img-container group relative overflow-hidden bg-black rounded-sm w-full h-full text-left cursor-zoom-in ${getEditorialGridClass(index)}`}
        >
          <Image
            src={photo.imageUrl}
            alt={photo.name || "Cinematic frame"}
            fill
            sizes="(max-width: 768px) 100vw, 70vw"
            className="parallax-img object-cover object-center scale-[1.2] opacity-90 group-hover:opacity-100 transition-opacity duration-700 ease-out will-change-transform"
            priority={index < 4}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out pointer-events-none" />
          
          <div className="absolute bottom-0 left-0 w-full p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none flex justify-between items-end">
            <div>
              <p className="text-white text-xs tracking-[0.2em] uppercase font-light mb-1 opacity-70">
                {index + 1 < 10 ? `0${index + 1}` : index + 1}
              </p>
              <h3 className="text-white text-lg md:text-xl tracking-wide font-light">
                {photo.name || "Untitled Study"}
              </h3>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}