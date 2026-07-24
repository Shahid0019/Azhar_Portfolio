'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import img from "@/public/assets/Azhar.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Updated with accurate brands and institutions from the portfolio
const CLIENTS_AND_BRANDS = [
  "Athwas Retail",
  "Amandeep Hospital",
  "Jamkash",
  "Alloha J&K",
  "RP School",
  "Ather Scooty",
  "BalRakshak",
  "Tramboo Sports",
  "Kashamkari"
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Slide-up reveal for every text line, scoped to this section only
    const lines = gsap.utils.toArray<HTMLElement>('.reveal-line', sectionRef.current);

    gsap.fromTo(lines,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.08,
        ease: "power4.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" }
      }
    );

    // Portrait wipe reveal on enter
    gsap.fromTo(imageWrapRef.current,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.3,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" }
      }
    );

    // Parallax drift for the portrait as the page scrolls
    gsap.to(portraitRef.current, {
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }, { scope: sectionRef });

  return (
    <section id="about" ref={sectionRef} className="py-20 md:py-32 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Portrait Column */}
          <div className="lg:col-span-5 w-full">
            <div ref={imageWrapRef} className="relative w-full aspect-4/5 rounded-sm overflow-hidden">
              <div ref={portraitRef} className="absolute left-0 right-0 top-[-8%] h-[116%]">
                <Image src={img} alt="Azhar Ahmad Shuroo" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/5 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-white text-sm tracking-[0.15em] uppercase font-medium">Director of Photography</p>
                <p className="text-white/60 text-xs tracking-[0.15em] uppercase mt-1">Based in Kashmir</p>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col space-y-14">

            <div className="space-y-6">
              <div className="overflow-hidden">
                <p className="reveal-line text-xs tracking-[0.3em] uppercase text-foreground/50 font-medium">
                  About
                </p>
              </div>
              <div className="overflow-hidden">
                <h2 className="reveal-line text-5xl md:text-7xl font-light tracking-tighter text-foreground leading-[0.9]">
                  About the <br /> <span className="italic text-foreground/50">Cinematographer</span>
                </h2>
              </div>
            </div>

            <div className="space-y-6">
              <div className="overflow-hidden">
                <p className="reveal-line text-foreground/70 leading-relaxed font-light text-lg max-w-2xl">
                  As a Director of Photography, I shape visual narratives through light, composition, and movement. I lead the artistic and technical direction of every frame—from camera and lens selection to the final color grade.
                </p>
              </div>
              <div className="overflow-hidden">
                <p className="reveal-line text-foreground/70 leading-relaxed font-light text-lg max-w-2xl">
                  Based in Kashmir, my work spans a diverse range of commercial and creative projects. My professional journey includes serving as a full-time Cinematographer at Miya Info Tech (Imad Clicks) and my current role crafting visual experiences at Oasis Ascend.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="overflow-hidden">
                <h3 className="reveal-line text-xs uppercase tracking-[0.2em] text-accent font-medium">Brands & Institutions</h3>
              </div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6">
                {CLIENTS_AND_BRANDS.map((client, index) => (
                  <li key={index} className="overflow-hidden border-b border-foreground/10">
                    <div className="reveal-line group flex items-center gap-3 text-foreground/80 font-light text-base py-3 transition-colors hover:text-foreground">
                      <span className="h-1 w-1 shrink-0 bg-accent transition-transform duration-300 group-hover:scale-150" />
                      {client}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden">
              <a
                href="#contact"
                className="reveal-line group inline-flex items-center gap-4 bg-foreground text-background px-8 py-4 text-xs tracking-widest uppercase font-medium transition-all duration-300 hover:scale-105 hover:bg-foreground/90 shadow-lg shadow-foreground/5 w-fit"
              >
                Let&apos;s Work Together
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
