"use client";
import React, { useRef, useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { EyebrowBadge } from "./ui-utils/EyebrowBadge";
import { HudFrame } from "./ui-utils/HudFrame";
import { FRAME_COUNT, HERO_TEXT_FADE_END, framePath } from "./lib/hero";
import { useLoading } from "@/context/LoadingContext";

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  // Grouped UI Refs for cleaner code
  const ui = { text: useRef<HTMLDivElement>(null), sideText: useRef<HTMLDivElement>(null), fill: useRef<HTMLDivElement>(null), pwr: useRef<HTMLSpanElement>(null) };

  const { isLoading, setIsLoading, setLoadProgress } = useLoading();
  const [ready, setReady] = useState(false);

  // 1. Load Images (Threshold: 65%, Min Time: 1.5s)
  useEffect(() => {
    let cancelled = false, loaded = 0;
    const start = Date.now();
    const threshold = Math.max(1, Math.floor(FRAME_COUNT * 0.65));

    setIsLoading(true);
    setLoadProgress(0);

    const finish = () => {
      clearTimeout(fallback);
      if (cancelled) return;
      setReady(true);
      setTimeout(() => !cancelled && setIsLoading(false), Math.max(400, 1500 - (Date.now() - start)));
    };

    // Safety net: if a single frame's load/error event never fires (stalled request,
    // connection-limit starvation, etc.) the loader must not stay stuck forever.
    const fallback = setTimeout(finish, 15000);

    const images = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image();
      img.decoding = "async";
      if (i < threshold) (img as any).fetchPriority = "high";

      img.onload = img.onerror = () => {
        if (cancelled || i >= threshold) return;
        loaded++;
        setLoadProgress(Math.round((loaded / threshold) * 100));
        if (loaded === threshold) finish();
      };
      img.src = framePath(i + 1);
      return img;
    });

    imagesRef.current = images;

    return () => {
      cancelled = true;
      clearTimeout(fallback);
      // Abort in-flight requests so a Strict Mode remount (or fast route re-entry)
      // doesn't leave two full sets of high-priority frame fetches racing each other.
      images.forEach((img) => {
        img.onload = img.onerror = null;
        img.src = "";
      });
    };
  }, [setIsLoading, setLoadProgress]);

  // 2. Initialize GSAP & Canvas
  useLayoutEffect(() => {
    if (!ready || isLoading || !canvasRef.current) return;
    let timer: number;

    const ctx = gsap.context(() => {
      const cvs = canvasRef.current!, ctx2d = cvs.getContext("2d")!, state = { f: 0 };

      const render = (i: number) => {
        const img = imagesRef.current[Math.round(i)];
        if (!img?.complete || !img.naturalWidth) return;

        const cw = window.innerWidth, ch = window.innerHeight;
        // Optimized aspect ratio math replacing the heavy if/else block
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * (cw <= 768 ? 1.3 : 1);
        const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;

        ctx2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      };

      const resize = () => {
        const dpr = window.devicePixelRatio || 1, cw = window.innerWidth, ch = window.innerHeight;
        cvs.width = cw * dpr; cvs.height = ch * dpr;
        cvs.style.width = cw + "px"; cvs.style.height = ch + "px";
        ctx2d.scale(dpr, dpr); render(state.f);
      };

      const updateUI = (p: number) => {
        const op1 = Math.max(0, 1 - p / HERO_TEXT_FADE_END);
        const op2 = Math.min(1, Math.max(0, (p - 0.1) / 0.08));

        if (ui.text.current) ui.text.current.style.cssText = `opacity:${op1}; transform:translateY(${(1 - op1) * 12}px)`;
        if (ui.sideText.current) ui.sideText.current.style.cssText = `opacity:${op2}; transform:translateY(${(1 - op2) * 14}px)`;
        if (ui.fill.current) ui.fill.current.style.transform = `scaleX(${p})`;
        if (ui.pwr.current) ui.pwr.current.textContent = (87.3 + Math.sin(p * Math.PI * 2) * 6.7).toFixed(1) + "%";
      };

      window.addEventListener("resize", () => { clearTimeout(timer); timer = window.setTimeout(resize, 100); });
      resize();

      gsap.to(state, {
        f: FRAME_COUNT - 1, snap: "f", ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "+=1500", scrub: 1.2, pin: true, onUpdate: s => updateUI(s.progress) },
        onUpdate: () => render(state.f)
      });
      updateUI(0);
    }, sectionRef);

    return () => { clearTimeout(timer); ctx.revert(); };
  }, [ready, isLoading]);

  return (
    <section ref={sectionRef} className="relative w-full h-screen overflow-hidden bg-background">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" style={{ willChange: "contents", transform: "translateZ(0)" }} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_10%,transparent_30%,rgba(10,10,11,0.45)_70%,rgba(10,10,11,0.85)_100%)]" />

      {/* HUD Corners - Mapped to save lines */}
      {[
        { c: "tl", pos: "left-6 top-24 md:left-10 md:top-28" }, { c: "tr", pos: "right-6 top-24 md:right-10 md:top-28" },
        { c: "bl", pos: "bottom-14 left-6 md:bottom-16 md:left-10" }, { c: "br", pos: "bottom-14 right-6 md:bottom-16 md:right-10" }
      ].map(h => (
        <div key={h.c} className={`pointer-events-none absolute text-accent ${h.pos}`}>
          <HudFrame corner={h.c as any} size={26} />
        </div>
      ))}

      {/* Hero Text */}
      <div ref={ui.text} className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-start gap-5 px-6 pb-24 md:px-12 md:pb-28" style={{ willChange: "opacity, transform" }}>
        <EyebrowBadge>DIRECTOR OF PHOTOGRAPHY // VISUAL STORYTELLER // ONLINE</EyebrowBadge>
        <h1 className="max-w-[14ch] font-sans text-5xl font-semibold leading-[0.95] tracking-tighter text-foreground md:text-7xl lg:text-8xl">I am<br /><span className="text-accent">Azhar.</span></h1>
        <p className="max-w-[42ch] font-sans text-sm leading-relaxed text-zinc-400 md:text-base">Capturing stories through light, motion, and emotion. Scroll to explore cinematic visuals, commercial productions, and creative filmmaking.</p>
      </div>

      {/* Side Text */}
      <div ref={ui.sideText} className="pointer-events-none absolute bottom-24 left-6 z-10 flex max-w-[85%] flex-col gap-4 opacity-0 md:bottom-28 md:left-12 md:max-w-[58%] md:gap-5" style={{ willChange: "opacity, transform" }}>
        <span className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)]" /> Visual Storytelling
        </span>
        <h2 className="font-sans text-4xl font-semibold leading-[0.88] tracking-tighter text-foreground md:text-7xl">Frame<br />Every <span className="text-accent">Moment</span></h2>
        <p className="max-w-[36ch] font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">Cinematic films, commercials & visual experiences crafted with precision.</p>
      </div>

      {/* Top Status */}
      <div className="pointer-events-none absolute left-6 top-20 z-10 flex items-center gap-2 md:left-10 md:top-24">
        <div className="h-px w-8 bg-accent/60" />
        <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-400">Production Status — Live</span>
      </div>
      <div className="pointer-events-none absolute right-6 top-20 z-10 flex items-center gap-3 md:right-10 md:top-24">
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-400 md:inline">Camera Ready</span>
        <span ref={ui.pwr} className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">REC ● ON</span>
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)]" />
      </div>

      {/* Bottom Progress */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-6 mb-3 h-px bg-white/10 md:mx-10">
          <div ref={ui.fill} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)", willChange: "transform" }} />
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