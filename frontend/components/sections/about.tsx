'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import img from "@/public/assets/Azhar.webp";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EXPERTISE = [
  "Digital Cinema (ARRI, RED, Sony)",
  "Advanced Lighting & Color Grading",
  "Drone Cinematography & Aerials",
  "4K & High Frame Rate Production",
  "Commercial Work",
  "Documentary Filmmaking"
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
    <section ref={sectionRef} className="mt-16 md:py-24 py-16 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Portrait Column */}
          <div className="lg:col-span-5 w-full">
            <div ref={portraitRef} className="relative w-full aspect-[4/5] rounded-sm overflow-hidden">
              <Image src={img} alt="Azhar" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:col-span-7 flex flex-col space-y-16">
            
            <div className="overflow-hidden">
              <h2 className="split-line text-5xl md:text-7xl font-light tracking-tighter text-foreground leading-[0.9]">
                About the <br/> <span className="italic text-foreground/50">Cinematographer</span>
              </h2>
            </div>

            <div className="overflow-hidden space-y-6">
              <p className="split-line text-foreground/70 leading-relaxed font-light text-lg max-w-2xl">
                I am a cinematographer with over 10 years of experience crafting visual narratives. My passion lies in the intersection of art and technical precision—creating images that move people emotionally.
              </p>
              <p className="split-line text-foreground/70 leading-relaxed font-light text-lg max-w-2xl">
                I use light, color, and movement as a language to enhance the director's vision and create unforgettable moments.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="split-line text-xs uppercase tracking-[0.2em] text-accent font-medium">Technical Expertise</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXPERTISE.map((skill, index) => (
                  <li key={index} className="split-line flex items-center gap-3 text-foreground/80 font-light text-sm">
                    <span className="h-1 w-1 bg-accent" />
                    {skill}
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