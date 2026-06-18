'use client';

import { useEffect, useRef } from 'react';
import { clients } from '@/lib/data';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Clients() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    gsap.fromTo(
      marqueeRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );

    // Marquee animation
    const marquee = marqueeRef.current;
    const marqueeContent = marquee.querySelector('[data-marquee-content]');

    if (marqueeContent) {
      const contentWidth = (marqueeContent as HTMLElement).offsetWidth;
      const marqueeWidth = marquee.offsetWidth;

      gsap.to('[data-marquee-item]', {
        x: -contentWidth,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light cinematic-text text-foreground mb-16">
          Trusted by Premium Brands
        </h2>

        <div
          ref={marqueeRef}
          className="relative overflow-hidden border border-foreground/20 rounded-lg p-8 md:p-12 glowing-border"
        >
          <div
            className="flex gap-12 md:gap-20"
            data-marquee-content
          >
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 min-w-max"
                data-marquee-item
              >
                <p className="text-foreground/60 cinematic-text font-light text-lg">
                  {client}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
