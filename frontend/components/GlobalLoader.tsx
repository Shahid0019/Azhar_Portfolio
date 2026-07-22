"use client";
import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLoading } from "@/context/LoadingContext";

// Duration of the final "fly through the lens" zoom + fade.
const TRANSITION_MS = 450;
const BLADE_COUNT = 10;

export const GlobalLoader = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const { isLoading, loadProgress } = useLoading();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mounted, setMounted] = useState(isHome);
  const [zooming, setZooming] = useState(false);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Only the home page drives isLoading (via Hero's frame preloader) — on every
    // other route it would otherwise sit stuck at its default `true` forever.
    if (!isHome) {
      setMounted(false);
      document.body.style.overflow = "";
      return;
    }

    if (isLoading) {
      setMounted(true);
      setZooming(false);
      document.body.style.overflow = "hidden";
    } else {
      setZooming(true);
      timeoutRef.current = setTimeout(() => {
        setMounted(false);
        document.body.style.overflow = "";
      }, TRANSITION_MS);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      document.body.style.overflow = "";
    };
  }, [isLoading, isHome]);

  if (!mounted || !isHome) return null;

  const progress = Math.min(100, Math.max(0, loadProgress));
  const openness = progress / 100; // 0 = closed, 1 = fully open

  return (
    <div
      className={`fixed inset-0 z-[999] flex items-center justify-center bg-black transition-all ease-[cubic-bezier(0.65,0,0.35,1)] ${
        zooming ? "scale-[6] opacity-0 pointer-events-none" : "scale-100 opacity-100"
      }`}
      style={{ transitionDuration: `${TRANSITION_MS}ms` }}
    >
      {/* ambient glow behind the glass */}
      <div className="pointer-events-none absolute h-[70vmin] w-[70vmin] rounded-full bg-[radial-gradient(circle,rgba(212,162,47,0.18),transparent_65%)]" />

      <ApertureIris openness={openness} />

      <div className="absolute bottom-[14%] flex flex-col items-center gap-5">
        <div className="flex items-center gap-3">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.5em] text-white/80">
            Initializing Optics
          </span>
        </div>
        <div className="relative h-[2px] w-64 overflow-hidden rounded-full bg-white/15 md:w-96">
          <div
            className="absolute left-0 top-0 h-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex w-64 justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-400 md:w-96">
          <span>f/1.4 — 50mm</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
};

function ApertureIris({ openness }: { openness: number }) {
  const blades = Array.from({ length: BLADE_COUNT });
  
  // Mechanical twist of the entire barrel assembly as it opens
  const extraSpin = openness * 25; 

  return (
    <div className="relative flex h-[46vmin] w-[46vmin] max-h-[420px] max-w-[420px] items-center justify-center rounded-full">
      
      {/* The internal clipping mask. This sits behind the barrel rings
        and perfectly contains the overlapping blade polygons.
      */}
      <div className="absolute inset-0 overflow-hidden rounded-full">
        {blades.map((_, i) => {
          const baseAngle = (360 / BLADE_COUNT) * i;
          return (
            <div
              key={i}
              className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `rotate(${baseAngle + extraSpin}deg)` }}
            >
              <div
                className="absolute bg-[#0a0a0a] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  left: "-50%",
                  right: "-50%",
                  bottom: "50%",
                  height: "100%",
                  transform: `translateY(-${openness * 48}%)`,
                  borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                  boxShadow: "0 6px 15px rgba(0, 0, 0, 0.9)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Barrel rings positioned ON TOP of the blades to act as the lens housing */}
      <div className="pointer-events-none absolute inset-0 rounded-full border border-white/20 shadow-[inset_0_0_30px_rgba(0,0,0,0.9)]" />
      <div className="pointer-events-none absolute inset-[4%] rounded-full border border-white/5" />
      <div className="pointer-events-none absolute inset-[8%] rounded-full border border-white/5" />

      {/* Center glint, covering the microscopic intersection point while fully closed */}
      <div
        className="absolute h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.8)] transition-opacity duration-300"
        style={{ opacity: openness > 0.05 ? 0 : 1 }}
      />
    </div>
  );
}