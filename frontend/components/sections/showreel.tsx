'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { apiClient } from '@/lib/api';

gsap.registerPlugin(ScrollTrigger);

export function Showreel() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [featuredProject, setFeaturedProject] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        const projects = await apiClient.projects.getProjects();
        setFeaturedProject(projects.find((p: any) => p.featured) || null);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    loadFeatured();
  }, []);

  useGSAP(() => {
    if (isLoading || !contentRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      }
    });

    tl.fromTo(contentRef.current, 
      { opacity: 0, y: 40 }, 
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    );
  }, { scope: sectionRef, dependencies: [isLoading] });

  const embedUrl = featuredProject ? featuredProject.embedCode?.match(/src="([^"]+)"/)?.[1] : '';

  if (isLoading) return <div className="h-[80vh] w-full animate-pulse bg-muted/20" />;
  if (!featuredProject) return null;

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-6 bg-background relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div ref={contentRef} className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Text Info */}
          <div className="lg:w-1/3 space-y-8">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-accent mb-3 block">Featured Archive</span>
              <h2 className="text-5xl md:text-7xl font-light tracking-tighter text-foreground leading-[0.9]">
                Latest <br/><span className="italic text-foreground/50">Showreel</span>
              </h2>
            </div>
            <p className="text-foreground/60 leading-relaxed max-w-sm">
              {featuredProject.description || "A glimpse into our visual language, crafted through precision, light, and narrative storytelling."}
            </p>
            <div className="flex items-center gap-4">
              <span className="h-[1px] w-12 bg-accent" />
              <span className="text-sm font-mono text-accent">{featuredProject.year}</span>
            </div>
          </div>

          {/* Video Container */}
          <div className="lg:w-2/3 w-full">
            <div className="relative group rounded-sm overflow-hidden border border-foreground/10 bg-black aspect-video shadow-2xl">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`${embedUrl}?autoplay=1&loop=1&mute=0&controls=0&modestbranding=1`}
                title={featuredProject.title}
                allow="autoplay; fullscreen"
              />
              
              {/* Overlay Interactive Elements */}
              <div className="absolute inset-0 border border-white/10 group-hover:border-accent/50 transition-colors duration-500" />
              
              <div className="absolute bottom-6 left-6 flex items-center gap-4 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                <span className="text-[10px] tracking-widest uppercase text-white font-medium">Now Playing</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}