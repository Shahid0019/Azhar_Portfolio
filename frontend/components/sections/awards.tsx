'use client';

import { useEffect, useRef } from 'react';
import { awards } from '@/lib/data';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Awards() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      if (!item) return;

      gsap.fromTo(
        item,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light cinematic-text text-foreground mb-16">
          Awards & Recognition
        </h2>

        <div className="space-y-6">
          {awards.map((award, idx) => (
            <div
              key={award.id}
              ref={(el) => {
                itemsRef.current[idx] = el;
              }}
              className="p-6 border-l-2 border-foreground/40 hover:border-foreground/80 transition-colors pl-8 hover-glow rounded-r-lg"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-lg font-light cinematic-text text-foreground">
                    {award.title}
                  </h3>
                  <p className="text-foreground/60 text-sm mt-1">{award.event}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-foreground/50">{award.year}</span>
                  <span
                    className={`px-3 py-1 text-xs cinematic-text font-light ${
                      award.status === 'Won'
                        ? 'bg-foreground/20 text-foreground'
                        : 'border border-foreground/30 text-foreground/60'
                    }`}
                  >
                    {award.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
