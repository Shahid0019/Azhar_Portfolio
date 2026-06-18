'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { VideoModal } from './video-model';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectItem {
  _id: string;
  title: string;
  thumbnailUrl?: string;
  role?: string;
  type?: string;
  featured?: boolean;
  cameraUsed?: string;
  embedCode: string;
  categoryId?: string | { _id: string };
}

export interface CategoryItem {
  _id: string;
  name: string;
}

interface ProjectGalleryProps {
  projects: ProjectItem[];
  categories: CategoryItem[];
  initialActiveCategory?: string;
  title?: string;
  subtitle?: string;
  showFilters?: boolean;
  showTypeFilters?: boolean;
  emptyMessage?: string;
  isLoading?: boolean;
}

function getCategoryId(project: ProjectItem) {
  return typeof project.categoryId === 'object'
    ? project.categoryId?._id
    : project.categoryId;
}

function ProjectFilterBar({
  categories,
  activeCategory,
  onSelectCategory,
}: {
  categories: CategoryItem[];
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}) {
  return (
    <div className="flex items-center gap-0 mt-2 flex-wrap">
      <button
        onClick={() => onSelectCategory('all')}
        className={`px-5 py-2 text-xs tracking-widest uppercase cinematic-text border transition-all ${
          activeCategory === 'all'
            ? 'bg-foreground text-background border-foreground'
            : 'bg-transparent text-foreground border-foreground/40 hover:border-foreground/70'
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category._id}
          onClick={() => onSelectCategory(category._id)}
          className={`px-5 py-2 text-xs tracking-widest uppercase cinematic-text border-t border-b border-r transition-all ${
            activeCategory === category._id
              ? 'bg-foreground text-background border-foreground'
              : 'bg-transparent text-foreground border-foreground/40 hover:border-foreground/70'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

function TypeFilterBar({
  activeType,
  onSelectType,
}: {
  activeType: string;
  onSelectType: (type: string) => void;
}) {
  const options = [
    { value: 'all', label: 'All' },
    { value: 'portrate', label: 'Portrait' },
    { value: 'landscape', label: 'Landscape' },
    { value: 'featured', label: 'Featured' },
  ];

  return (
    <div className="flex items-center gap-3 flex-wrap mt-4">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onSelectType(option.value)}
          className={`px-4 py-2 text-xs tracking-widest uppercase cinematic-text rounded-full transition-all border ${
            activeType === option.value
              ? 'bg-foreground text-background border-foreground'
              : 'bg-transparent text-foreground border-foreground/30 hover:border-foreground/70'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function ProjectCard({
  project,
  onWatchFilm,
  innerRef,
}: {
  project: ProjectItem;
  onWatchFilm: (project: ProjectItem) => void;
  innerRef: (el: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={innerRef}
      className="group cursor-pointer relative overflow-hidden"
      style={{ aspectRatio: '16/10' }}
    >
      <img
        src={project.thumbnailUrl || '/placeholder.jpg'}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

      <div className="absolute bottom-0 left-0 p-6">
        <h3 className="text-xl font-light cinematic-text text-white leading-tight mb-1">
          {project.title}
        </h3>
        <p className="text-xs tracking-wide text-white/60 cinematic-text">
          {project.role || 'Cinematography'}
          {project.cameraUsed ? ` · ${project.cameraUsed}` : ''}
        </p>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onWatchFilm(project);
          }}
          className="px-5 py-2 bg-foreground text-background text-xs tracking-widest uppercase cinematic-text hover:bg-foreground/90 transition-all"
        >
          Watch Film
        </button>
      </div>
    </div>
  );
}

export function ProjectGallery({
  projects,
  categories,
  initialActiveCategory = 'all',
  title = 'Projects',
  subtitle = 'Selected Work',
  showFilters = true,
  showTypeFilters = false,
  emptyMessage = 'No projects found.',
  isLoading = false,
}: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState(initialActiveCategory);
  const [activeType, setActiveType] = useState('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const categoryFilteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter(
          (project) => getCategoryId(project) === activeCategory
        );

  const filteredProjects = activeType === 'all'
    ? categoryFilteredProjects
    : activeType === 'featured'
      ? categoryFilteredProjects.filter((project) => project.featured)
      : categoryFilteredProjects.filter((project) => project.type === activeType);

  useEffect(() => {
    itemsRef.current.forEach((item, idx) => {
      if (!item) return;

      gsap.fromTo(
        item,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: idx * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    });
  }, [filteredProjects]);

  const handleWatchFilm = (project: ProjectItem) => {
    setSelectedProject(project);
    setIsVideoModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsVideoModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section id="projects" ref={sectionRef} className="bg-background max-w-7xl mx-auto">
      <div className="px-6 pt-10 pb-6 max-w-full">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-foreground/50 cinematic-text mb-3">
              {subtitle}
            </p>
            <h2 className="text-6xl md:text-7xl font-light cinematic-text text-foreground leading-none">
              {title}
            </h2>
          </div>

          <div className="w-full">
            {showFilters && categories.length > 0 && (
              <ProjectFilterBar
                categories={categories}
                activeCategory={activeCategory}
                onSelectCategory={setActiveCategory}
              />
            )}

            {showTypeFilters && (
              <TypeFilterBar
                activeType={activeType}
                onSelectType={setActiveType}
              />
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          <div className="col-span-full text-center text-foreground/60 py-24">
            Loading projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="col-span-full text-center text-foreground/60 py-24">
            {emptyMessage}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="col-span-full text-center text-foreground/60 py-24">
            {emptyMessage}
          </div>
        ) : (
          filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project._id}
              project={project}
              innerRef={(el) => {
                itemsRef.current[idx] = el;
              }}
              onWatchFilm={handleWatchFilm}
            />
          ))
        )}
      </div>

      {selectedProject && (
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={handleCloseModal}
          embedCode={selectedProject.embedCode}
          title={selectedProject.title}
        />
      )}
    </section>
  );
}
