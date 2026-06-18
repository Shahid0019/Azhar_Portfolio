"use client";

import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

const DEFAULT_DATA = [
  "https://images.unsplash.com/photo-1540968221243-29f5d70540bf?w=800&auto=format&fit=crop&q=60",
  // ... your default images
];

interface Slider3DProps {
  images?: string[];
  duration?: number;
  cardWidth?: string;
  cardAspectRatio?: string;
  perspective?: string;
  containerClassName?: string;
  imageClassName?: string;
  rotationDirection?: "left" | "right";
  withMask?: boolean;
}

export default function ImageSlider3D({
  images = DEFAULT_DATA,
  duration = 32,
  cardWidth = "17.5em",
  cardAspectRatio = "7/10",
  perspective = "35em",
  containerClassName = "",
  imageClassName = "",
  rotationDirection = "left",
  withMask = true,
}: Slider3DProps) {
  const n = images.length;
  const prefersReducedMotion = useReducedMotion();
  const animationDuration = prefersReducedMotion ? duration * 4 : duration;

  const rotationValues = rotationDirection === "left" ? [0, 360] : [360, 0];

  // Memoize mask styles to prevent unnecessary recalculations
  const maskStyles = useMemo(() => (withMask ? {
    WebkitMask: "linear-gradient(90deg, transparent, #000 20% 80%, transparent)",
    mask: "linear-gradient(90deg, transparent, #000 20% 80%, transparent)",
  } : {}), [withMask]);

  return (
    <div
      className={`grid w-full h-full min-h-[500px] overflow-hidden place-items-center ${containerClassName}`}
      style={{
        perspective: perspective,
        ...maskStyles,
      }}
    >
      <motion.div
        className="grid place-self-center pointer-events-auto"
        style={{
          transformStyle: "preserve-3d",
          // CRUCIAL: Forces the browser to hand this animation over to the GPU
          willChange: "transform",
        }}
        animate={{
          rotateY: rotationValues,
        }}
        transition={{
          duration: animationDuration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="col-start-1 row-start-1 absolute top-1/2 left-1/2"
            style={{
              width: cardWidth,
              aspectRatio: cardAspectRatio,
              // Move the center origin to allow perfect rotation
              marginLeft: `calc(-1 * (${cardWidth} / 2))`,
              marginTop: `calc(-1 * (${cardWidth} / (2 * (${cardAspectRatio.replace('/', '/')}))))`, // Simple aspect ratio height calc
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              // CRUCIAL: translateZ(0) trick forces hardware acceleration per-card
              transform: `rotateY(calc(${i} * (1turn / ${n}))) translateZ(calc(-1 * (0.5 * ${cardWidth} + 0.5em) / tan(0.5 * (1turn / ${n})))) translateZ(0)`,
            }}
          >
            <Image
              src={src}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              alt={`Cinematic Frame ${i + 1}`}
              className={`object-cover rounded-[1.5em] shadow-2xl ${imageClassName}`}
              // Ensure Next.js optimizes loading to prevent main-thread blocking
              priority={i < 4} // Load the front-facing images immediately
              loading={i >= 4 ? "lazy" : undefined}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}