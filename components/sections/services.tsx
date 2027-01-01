'use client';

import { useRef } from 'react';
import { services } from '@/lib/data';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Safely register plugins for Next.js SSR
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // We can target classes directly within the scope instead of managing an array of refs
    gsap.fromTo(
      '.service-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );

    gsap.fromTo(
      '.reveal-header',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="services" ref={sectionRef} className="py-16 md:py-24 px-6 bg-background relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 md:mb-32 border-b border-foreground/10 pb-12">
          <div className="max-w-2xl">
            <p className="reveal-header text-xs tracking-[0.4em] uppercase text-foreground/50 font-medium mb-6">
              Capabilities
            </p>
            <h2 className="reveal-header text-5xl md:text-7xl lg:text-8xl font-thin tracking-tighter text-foreground leading-none">
              Specialized <br />
              <span className="italic text-foreground/60 pr-4">Services.</span>
            </h2>
          </div>
          <p className="reveal-header max-w-sm text-sm text-foreground/60 leading-relaxed font-light md:text-right pb-2">
            Elevating narratives through technical precision and visionary cinematography. 
            From initial concept to final color grade.
          </p>
        </div>

        {/* Spacious 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-24">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="service-card group relative pt-8 cursor-pointer"
            >
              {/* Static faint border */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-foreground/10" />
              
              {/* Animated Hover Border (Amber/Gold or Foreground) */}
              <div className="absolute top-0 left-0 h-[2px] bg-foreground w-0 group-hover:w-full transition-all duration-700 ease-out" />

              <div className="flex justify-between items-start mb-8">
                {/* Large Editorial Number */}
                <span className="text-foreground/30 font-light text-2xl tracking-widest group-hover:text-foreground/70 transition-colors duration-500">
                  {index + 1 < 10 ? `0${index + 1}` : index + 1}
                </span>
              
              </div>

              {/* Title & Description */}
              <div className="transform group-hover:-translate-y-2 transition-transform duration-500 ease-out">
                <h3 className="text-3xl md:text-4xl font-light text-foreground mb-4">
                  {service.name}
                </h3>
                <p className="text-base text-foreground/60 leading-relaxed font-light max-w-md">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}