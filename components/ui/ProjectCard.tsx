'use client';

import { Link } from 'next-view-transitions';
import React from 'react';

export default function ProjectCard({
  project,
  categorySlug,
  index,
  setRef,
}: {
  project: any;
  categorySlug: string;
  index: number;
  setRef?: (el: HTMLAnchorElement | null) => void;
}) {
  return (
    <Link
      key={project._id}
      href={`/categories/${categorySlug}/${project._id}`}
      ref={(el) => setRef && setRef(el)}
      className="group relative overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_hsl(var(--foreground)/0.08)]"
      style={{ aspectRatio: '16/10' }}
    >
      <img
        src={project.thumbnailUrl || '/placeholder.jpg'}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-xl font-light cinematic-text text-white leading-tight mb-1">{project.title}</h3>
        <p className="text-xs tracking-wide text-white/60 cinematic-text">
          {project.role || 'Cinematography'}
          {project.cameraUsed ? ` · ${project.cameraUsed}` : ''}
        </p>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="inline-flex rounded-full bg-foreground px-5 py-2 text-xs tracking-widest uppercase text-background shadow-lg shadow-black/20">
          Open category playlist
        </span>
      </div>
    </Link>
  );
}
