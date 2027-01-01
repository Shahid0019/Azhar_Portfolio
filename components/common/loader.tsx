"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Great_Vibes } from "next/font/google"; 

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function Loader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const letters = textContainerRef.current?.children;

    if (!letters) return;

    const tl = gsap.timeline();

    // 1. Handwriting simulation
    tl.fromTo(
      letters,
      {
        clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
        opacity: 0,
      },
      {
        clipPath: "polygon(0% 0%, 120% 0%, 120% 100%, 0% 100%)",
        opacity: 1,
        duration: 0.8,
        stagger: 0.3, 
        ease: "power2.inOut",
      }
    );

    // 2. Continuous Star Rotation
    gsap.to(starRef.current, {
      rotation: 360,
      duration: 6,
      repeat: -1,
      ease: "linear",
      transformOrigin: "center center",
    });

    return () => {
      tl.kill();
      gsap.killTweensOf(starRef.current);
    };
  }, []);

  const word = "Azhar";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Main Handwriting Text */}
      <div
        ref={textContainerRef}
        // UPDATED: Using arbitrary values for massive font sizes
        className={`flex text-white text-[120px] sm:text-[160px] md:text-[220px] lg:text-[280px] capitalize tracking-tight ${greatVibes.className}`}
      >
        {word.split("").map((char, index) => (
          <span
            key={index}
            // UPDATED: Increased negative margins to keep larger letters connected
            className={`inline-block ${
              index !== 0 ? "-ml-3 sm:-ml-5 md:-ml-8 lg:-ml-10" : ""
            }`} 
          >
            {char}
          </span>
        ))}
      </div>

      {/* Sparkle / Star Icon */}
      <svg
        ref={starRef}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        // UPDATED: Made the star slightly larger to match the bigger text
        className="absolute bottom-8 right-8 w-10 h-10 md:w-16 md:h-16 text-zinc-600"
      >
        <path
          d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}