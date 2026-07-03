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
  const portraitRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Reveal animation for all text blocks
    const lines = document.querySelectorAll('.split-line');

    gsap.fromTo(lines,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "40% 70%" }
      }
    );

    // Parallax effect for the portrait
    gsap.to(portraitRef.current, {
      y: -50,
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
    <section ref={sectionRef} className="md:py-24 py-16 px-6 bg-background relative overflow-hidden"
  
    >
      <div style={{
      backgroundImage: `url(${img.src})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed'
    }} className='absolute inset-0 md:hidden block'></div>
      <div className="absolute inset-0 bg-black/50 z-10 backdrop-blur-[2px]"> 
      </div>
      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

          {/* Portrait Column */}
          <div className="lg:col-span-5 w-full hidden lg:block">
            <div ref={portraitRef} className="relative w-full aspect-[4/5] rounded-sm overflow-hidden">
              <Image src={img} alt="Azhar Ahmad Shuroo" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col space-y-16">

            <div className="overflow-hidden">
              <h2 className="split-line text-5xl md:text-7xl font-light tracking-tighter text-foreground leading-[0.9]">
                About the <br /> <span className="italic text-foreground/50">Cinematographer</span>
              </h2>
            </div>

            <div className="overflow-hidden space-y-6">
              <p className="split-line text-foreground/70 leading-relaxed font-light text-lg max-w-2xl">
                As a Director of Photography, I shape visual narratives through light, composition, and movement. I lead the artistic and technical direction of every frame—from camera and lens selection to the final color grade.
              </p>
              <p className="split-line text-foreground/70 leading-relaxed font-light text-lg max-w-2xl">
                Based in Kashmir, my work spans a diverse range of commercial and creative projects. My professional journey includes serving as a full-time Cinematographer at Miya Info Tech (Imad Clicks) and my current role crafting visual experiences at Oasis Ascend.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="split-line text-xs uppercase tracking-[0.2em] text-accent font-medium">Brands & Institutions</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                {CLIENTS_AND_BRANDS.map((client, index) => (
                  <li key={index} className="split-line flex items-center gap-3 text-foreground/80 font-light text-lg">
                    <span className="h-1 w-1 bg-accent" />
                    {client}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}