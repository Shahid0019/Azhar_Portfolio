"use client";

import React, { useRef, useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EyebrowBadge } from "./ui-utils/EyebrowBadge";
import { HudFrame } from "./ui-utils/HudFrame";
import { DIALOGUES, FRAME_COUNT, HERO_TEXT_FADE_END, framePath } from "./lib/hero";
import { useLoading } from "@/context/LoadingContext";

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Consume Global State
  const { isLoading, setIsLoading, setLoadProgress } = useLoading();
  const [initialFramesReady, setInitialFramesReady] = useState(false);

  // UI Element Refs
  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const bigLeftTextRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const powerReadoutRef = useRef<HTMLSpanElement | null>(null);

  // 1. Load images and update Global Context
  useEffect(() => {
    let cancelled = false;
    let initialLoadedCount = 0;
    const frameImages: HTMLImageElement[] = new Array(FRAME_COUNT);

    // How many frames MUST load before we drop the loading screen?
    // 15 is usually enough to cover the initial screen and first scroll movement.
    const THRESHOLD = Math.min(15, FRAME_COUNT);

    // Reset loader if component remounts
    setIsLoading(true);
    setLoadProgress(0);

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.decoding = "async";

      // Force the browser to prioritize the critical first batch
      if (i < THRESHOLD) {
        // @ts-ignore - fetchPriority is valid in modern browsers
        img.fetchPriority = "high";
      }

      img.onload = img.onerror = () => {
        if (cancelled) return;

        // We only base the loading screen's progress on our THRESHOLD batch
        if (i < THRESHOLD) {
          initialLoadedCount++;
          const currentProgress = Math.round((initialLoadedCount / THRESHOLD) * 100);
          setLoadProgress(currentProgress);

          if (initialLoadedCount === THRESHOLD) {
            setInitialFramesReady(true);
            // Small delay so user sees 100% before fading out
            setTimeout(() => {
              if (!cancelled) setIsLoading(false);
            }, 400); 
          }
        }
      };

      img.src = framePath(i + 1);
      frameImages[i] = img;
    }

    imagesRef.current = frameImages;

    return () => {
      cancelled = true;
    };
  }, [setIsLoading, setLoadProgress]);

  // 2. Initialize GSAP once the initial batch of frames is ready
  useLayoutEffect(() => {
    // Wait until our threshold is met AND the global loading screen is done
    if (!initialFramesReady || isLoading || !canvasRef.current) return;

    const images = imagesRef.current;
    let resizeTimeout: number;
    let cleanupResize: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const context = canvas.getContext("2d");
      if (!context) return;

      const frameState = { frame: 0 };

      const renderFrame = (index: number) => {
        const img = images[Math.round(index)];
        // If the user scrolls faster than the background download, safely skip rendering
        if (!img?.complete || img.naturalWidth === 0) return;

        const cw = window.innerWidth;
        const ch = window.innerHeight;
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = cw / ch;

        let drawW = cw;
        let drawH = ch;

        if (canvasRatio > imgRatio) {
          drawW = cw;
          drawH = cw / imgRatio;
        } else {
          drawH = ch;
          drawW = ch * imgRatio;
        }

        if (window.innerWidth <= 768) {
          drawW *= 1.3;
          drawH *= 1.3;
        }

        const drawX = (cw - drawW) / 2;
        const drawY = (ch - drawH) / 2;

        context.drawImage(img, drawX, drawY, drawW, drawH);
      };

      const resizeCanvas = () => {
        const scale = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * scale;
        canvas.height = window.innerHeight * scale;
        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";
        context.scale(scale, scale);
        renderFrame(frameState.frame);
      };

      const debouncedResize = () => {
        window.clearTimeout(resizeTimeout);
        resizeTimeout = window.setTimeout(resizeCanvas, 100);
      };

      const updateUI = (progress: number) => {
        if (heroTextRef.current) {
          const opacity = Math.max(0, 1 - progress / HERO_TEXT_FADE_END);
          heroTextRef.current.style.opacity = String(opacity);
          heroTextRef.current.style.transform = `translateY(${(1 - opacity) * 12}px)`;
        }
        if (bigLeftTextRef.current) {
          const op = Math.min(1, Math.max(0, (progress - 0.1) / 0.08));
          bigLeftTextRef.current.style.opacity = String(op);
          bigLeftTextRef.current.style.transform = `translateY(${(1 - op) * 14}px)`;
        }
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${progress})`;
        }
        if (powerReadoutRef.current) {
          const pwr = 87.3 + Math.sin(progress * Math.PI * 2) * 6.7;
          powerReadoutRef.current.textContent = pwr.toFixed(1) + "%";
        }
      };

      window.addEventListener("resize", debouncedResize);
      resizeCanvas();

      gsap.to(frameState, {
        frame: FRAME_COUNT - 1,
        snap: "frame",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1500",
          scrub: 1.2,
          pin: true,
          onUpdate: (self) => updateUI(self.progress),
        },
        onUpdate: () => renderFrame(frameState.frame),
      });

      renderFrame(0);
      updateUI(0);

      cleanupResize = () => window.removeEventListener("resize", debouncedResize);
    }, sectionRef);

    return () => {
      window.clearTimeout(resizeTimeout);
      cleanupResize?.();
      ctx.revert();
    };
  }, [initialFramesReady, isLoading]);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-background">
      
      {/* 1. Canvas Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{ willChange: "contents", transform: "translateZ(0)" }}
      />

      {/* 2. Vignette/Gradient Layer */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(120% 80% at 50% 10%, transparent 30%, rgba(10,10,11,0.45) 70%, rgba(10,10,11,0.85) 100%)",
        }}
      />

      {/* 3. HUD Corners */}
      <div className="pointer-events-none absolute left-6 top-24 text-accent md:left-10 md:top-28">
        <HudFrame corner="tl" size={26} />
      </div>
      <div className="pointer-events-none absolute right-6 top-24 text-accent md:right-10 md:top-28">
        <HudFrame corner="tr" size={26} />
      </div>
      <div className="pointer-events-none absolute bottom-14 left-6 text-accent md:bottom-16 md:left-10">
        <HudFrame corner="bl" size={26} />
      </div>
      <div className="pointer-events-none absolute bottom-14 right-6 text-accent md:bottom-16 md:right-10">
        <HudFrame corner="br" size={26} />
      </div>

      {/* 4. Center Hero Text */}
      <div
        ref={heroTextRef}
        className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start gap-5 px-6 pb-24 md:px-12 md:pb-28"
        style={{ willChange: "opacity, transform" }}
      >
        <EyebrowBadge>DIRECTOR OF PHOTOGRAPHY // VISUAL STORYTELLER // ONLINE</EyebrowBadge>

        <h1 className="max-w-[14ch] font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
          I am
          <br />
          <span className="text-accent">Azhar.</span>
        </h1>

        <p className="max-w-[42ch] font-sans text-sm leading-relaxed text-zinc-400 md:text-base">
          Capturing stories through light, motion, and emotion. Scroll to explore
          cinematic visuals, commercial productions, and creative filmmaking.
        </p>
      </div>

      {/* 5. Big Left Text */}
      <div
        ref={bigLeftTextRef}
        className="pointer-events-none absolute bottom-24 left-6 z-10 flex max-w-[85%] flex-col gap-4 md:bottom-28 md:left-12 md:max-w-[58%] md:gap-5"
        style={{ opacity: 0, willChange: "opacity, transform" }}
      >
        <span className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          <span
            aria-hidden
            className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)]"
          />
          Visual Storytelling
        </span>

        <h2 className="font-sans font-semibold leading-[0.88] tracking-tighter text-foreground text-4xl md:text-7xl ">
          Frame
          <br />
          Every <span className="text-accent">Moment</span>
        </h2>

        <p className="max-w-[36ch] font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
          Cinematic films, commercials &amp; visual experiences crafted with precision.
        </p>
      </div>

      {/* 6. Production Status Indicators */}
      <div className="pointer-events-none absolute left-6 top-20 z-10 flex items-center gap-2 md:left-10 md:top-24">
        <div className="h-px w-8 bg-accent/60" />
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-400">
          Production Status — Live
        </span>
      </div>

      <div className="pointer-events-none absolute right-6 top-20 z-10 flex items-center gap-3 md:right-10 md:top-24">
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-400 hidden md:inline">
          Camera Ready
        </span>

        <span
          ref={powerReadoutRef}
          className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent"
        >
          REC ● ON
        </span>

        <span
          aria-hidden
          className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)]"
        />
      </div>

      {/* 7. Bottom Progress Bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-6 mb-3 h-px bg-white/10 md:mx-10">
          <div
            ref={progressFillRef}
            className="h-full origin-left bg-accent"
            style={{ transform: "scaleX(0)", willChange: "transform" }}
          />
        </div>

        <div className="mx-6 flex items-center justify-between pb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:mx-10">
          <span>REEL 001 / {FRAME_COUNT}</span>
          <span className="hidden md:inline">CINEMATIC SHOWCASE</span>
          <span>Scroll ↓</span>
        </div>
      </div>
    </section>
  );
};