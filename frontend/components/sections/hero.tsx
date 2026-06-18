"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 71;

// ffmpeg command: ffmpeg -i input.mp4 -start_number 1 -vsync 0 -q:v 1 public/frames/frame_%04d.jpg

export const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // 1. Load Images
  useEffect(() => {
    const frameImages: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `./frames/frame_${String(i).padStart(4, "0")}.jpg`;
      frameImages.push(img);
    }
    setImages(frameImages);
  }, []);

  // 2. Setup Canvas & ScrollTrigger
  useEffect(() => {
    if (images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;

    const scale = window.devicePixelRatio || 1;
    canvas.width = 1920 * scale;
    canvas.height = 800* scale;
    context.scale(scale, scale);

    const frameState = { frame: 0 };

    const render = () => {
      const img = images[frameState.frame];
      if (img?.complete) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(
          img,
          0,
          0,
          canvas.width / scale,
          canvas.height / scale
        );
      }
    };

    gsap.to(frameState, {
      frame: TOTAL_FRAMES - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        start: "top top",
        end: "5000px",
        scrub: true,
      },
      onUpdate: render,
    });

    // Draw first frame immediately on load
    images[0].onload = render;
    if (images[0].complete) render(); // Edge case: image is already cached
  }, [images]);

  return (
    <div className="relative">
      {/* Fixed Canvas in Background */}
      <canvas
        ref={canvasRef}
        className="fixed left-0 top-0 z-[1] h-screen w-screen"
      />
      
      {/* Scrollable Content Area */}
      <div className="relative z-[2]">
        <div className="h-[5000px] w-screen">
          {/* Paragraphs spaced through scroll */}
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`flex px-8 py-[20vh] ${
                i % 2 === 0 ? "justify-start" : "justify-end"
              }`}
            >
              <p
                className="max-w-[40%] rounded-lg bg-black/85 p-8 text-xl leading-8 text-white backdrop-blur-md border border-white/10 shadow-xl"
              >
                {`Paragraph ${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};