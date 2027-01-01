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

  // --- Build a safe, correctly-formed embed URL ---
  // 1. Decode HTML entities that CMS-stored embed HTML often contains (&amp; -> &)
  const decodedEmbedCode = featuredProject?.embedCode
    ? featuredProject.embedCode.replace(/&amp;/g, '&')
    : '';

  // 2. Extract the raw src from the embed HTML
  const rawEmbedUrl = decodedEmbedCode.match(/src="([^"]+)"/)?.[1] ?? '';

  // 3. Extract the video ID (last path segment, stripped of any existing query string)
  const videoId = rawEmbedUrl ? rawEmbedUrl.split('/').pop()?.split('?')[0] ?? '' : '';

  // 4. Merge autoplay params safely using URL/URLSearchParams instead of string
  //    concatenation — this avoids the "double ?" bug that silently breaks
  //    autoplay when embedCode already contains query params.
  let embedUrl = '';
  if (rawEmbedUrl) {
    try {
      const url = new URL(rawEmbedUrl);
      url.searchParams.set('autoplay', '1');
      url.searchParams.set('mute', '1');
      url.searchParams.set('loop', '1');
      url.searchParams.set('playlist', videoId);
      url.searchParams.set('controls', '0');
      url.searchParams.set('modestbranding', '1');
      url.searchParams.set('playsinline', '1');
      url.searchParams.set('rel', '0');
      embedUrl = url.toString();
    } catch (err) {
      console.error('Invalid embed URL:', rawEmbedUrl, err);
    }
  }

  if (isLoading) return <div className="h-[80vh] w-full animate-pulse bg-muted/20" />;
  if (!featuredProject) return null;
  if (!embedUrl) return null; // no valid embed URL found — nothing to render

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
                Latest <br /><span className="italic text-foreground/50">Showreel</span>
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
            <div className="relative group rounded-sm overflow-hidden border border-foreground/10 bg-black aspect-video shadow-2xl pointer-events-none">

              <iframe
                className="absolute inset-0 w-full h-full scale-[1.05]" // scale hides the tiny black borders youtube sometimes adds
                src={embedUrl}
                title={featuredProject.title}
                // allow="autoplay" is required by the browser to permit the script to start the video
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                tabIndex={-1}
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}