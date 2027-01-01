"use client";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EyebrowBadge } from "./ui-utils/EyebrowBadge";
import { HERO_TEXT_FADE_END } from "./lib/hero";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// 1080p60, all-I-frame re-encode of the original Azhar.mp4, ~15.5Mbps, ~13.8MB:
// ffmpeg -i Azhar.mp4 -c:v libx264 -preset slow -crf 22 -r 60 -g 1
//   -keyint_min 1 -pix_fmt yuv420p -movflags +faststart -an Azhar_v2.mp4
//
// A smaller, GOP-encoded version also lives at Azhar_v2_optimized.mp4
// (~3.3MB, see git history for the ffmpeg recipe) if load time becomes
// a priority over serving the highest-quality source.
const HERO_VIDEO_SRC = "/videos/Azhar_v2.mp4";
const HERO_VIDEO_POSTER = "/videos/azhar-poster.jpg";

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Grouped UI Refs for cleaner code
  const ui = { text: useRef<HTMLDivElement>(null), sideText: useRef<HTMLDivElement>(null), fill: useRef<HTMLDivElement>(null) };

  const [ready, setReady] = useState(false);

  // 1. Wait for video metadata (duration) before wiring up scroll-scrubbing
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleReady = () => setReady(true);
    video.addEventListener("loadedmetadata", handleReady);

    // The clip can already be sitting in the HTTP cache from a previous
    // visit, in which case the event above may never fire again.
    if (video.readyState >= 1) handleReady();

    return () => video.removeEventListener("loadedmetadata", handleReady);
  }, []);

  // 2. Drive video.currentTime from scroll position once metadata is ready
  useGSAP(
    () => {
      const video = videoRef.current;
      if (!ready || !video) return;

      const updateUI = (p: number) => {
        const op1 = Math.max(0, 1 - p / HERO_TEXT_FADE_END);
        const op2 = Math.min(1, Math.max(0, (p - 0.1) / 0.08));

        if (ui.text.current) ui.text.current.style.cssText = `opacity:${op1}; transform:translateY(${(1 - op1) * 12}px)`;
        if (ui.sideText.current) ui.sideText.current.style.cssText = `opacity:${op2}; transform:translateY(${(1 - op2) * 14}px)`;
        if (ui.fill.current) ui.fill.current.style.transform = `scaleX(${p})`;
      };

      // Proxy object we tween toward — smoother than snapping currentTime
      // directly to the scroll-driven target on every scrub tick.
      const videoTime = { time: 0 };

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
        onUpdate: (self) => {
          updateUI(self.progress);
          if (!video.duration) return;

          gsap.to(videoTime, {
            time: self.progress * video.duration,
            duration: 1,
            ease: "power1.out",
            overwrite: true,
            onUpdate: () => { video.currentTime = videoTime.time; },
          });
        },
      });

      updateUI(0);
    },
    { scope: sectionRef, dependencies: [ready] }
  );

  return (
    <section ref={sectionRef} className="relative h-[400vh] w-full bg-background">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={HERO_VIDEO_SRC}
          poster={HERO_VIDEO_POSTER}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: "contents", transform: "translateZ(0)" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_10%,transparent_30%,rgba(10,10,11,0.45)_70%,rgba(10,10,11,0.85)_100%)]" />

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

        {/* Scroll progress + cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <div className="mx-6 mb-3 h-px bg-white/10 md:mx-10">
            <div ref={ui.fill} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)", willChange: "transform" }} />
          </div>
          <div className="mx-6 flex items-center justify-end pb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:mx-10">
            <span>Scroll ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
};
