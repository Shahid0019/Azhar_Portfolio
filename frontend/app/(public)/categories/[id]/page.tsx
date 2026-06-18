"use client";

import React, { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import { apiClient } from "@/lib/api";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { VideoModal } from "@/components/common/video-model";

// Safely register plugins for Next.js
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface Project {
  _id: string;
  title: string;
  thumbnailUrl?: string;
  embedCode?: string;
  role?: string;
  cameraUsed?: string;
  type?: "portrate" | "landscape";
}

interface Category {
  _id: string;
  name: string;
  slug?: string;
}

const Page = () => {
  const params = useParams();
  const id = params?.id as string;

  const [projects, setProjects] = useState<Project[]>([]);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [categoryName, setCategoryName] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [selectedType, setSelectedType] = useState<"portrate" | "landscape" | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const sectionRef = useRef<HTMLDivElement>(null);

  // 1. Data Loading & Smart Defaulting
  useEffect(() => {
    const loadCategoryData = async () => {
      try {
        setIsLoading(true);

        const category = await apiClient.projects.getProjectsByCategory(id);
        setCategoryName(category?.name || "All Projects");

        const projectsData = (await apiClient.projects.getProjectsByCategory(id)) as Project[] || [];
        setAllProjects(projectsData);

        // SMART DEFAULT LOGIC:
        // Check what types of videos actually exist in this category
        const hasLandscape = projectsData.some((p) => p.type === "landscape");
        const hasPortrait = projectsData.some((p) => p.type === "portrate");

        if (hasLandscape) {
          setSelectedType("landscape"); // Default to Videos if they exist
        } else if (hasPortrait) {
          setSelectedType("portrate"); // Fallback to Reels if only Reels exist
        } else {
          setSelectedType(null); // Neither exist
        }

      } catch (err) {
        console.error("[Frontend] Error loading category data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      loadCategoryData();
    }
  }, [id]);

  // 2. Filter Logic (Search & Type)
  useEffect(() => {
    let filtered = [...allProjects];

    if (selectedType) {
      filtered = filtered.filter((project) => project.type === selectedType);
    }

    if (searchTerm.trim()) {
      filtered = filtered.filter((project) =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setProjects(filtered);
  }, [selectedType, searchTerm, allProjects]);

  // 3. GSAP Entrance Animations
  useGSAP(() => {
    if (isLoading || projects.length === 0) return;

    gsap.fromTo(
      ".project-card",
      { opacity: 0, y: 40, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 85%",
        },
      }
    );
  }, { scope: sectionRef, dependencies: [projects, isLoading] });

  // Modal Handlers
  const handleWatchFilm = (project: Project) => {
    setSelectedProject(project);
    setIsVideoModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsVideoModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
    }, 300);
  };

  // Helper to reset filters to the smart default
  const handleClearFilters = () => {
    const hasLandscape = allProjects.some((p) => p.type === "landscape");
    const hasPortrait = allProjects.some((p) => p.type === "portrate");
    
    setSelectedType(hasLandscape ? "landscape" : hasPortrait ? "portrate" : null);
    setSearchTerm("");
  };

  return (
    <div ref={sectionRef} className="min-h-screen bg-background py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Cinematic Header */}
        <div className="mb-16 md:mb-24">
          <p className="text-xs tracking-[0.4em] uppercase text-foreground/50 font-medium mb-4">
           Video Category 
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-thin tracking-tight text-foreground leading-none">
            {categoryName}
            <span className="text-accent/50 italic">.</span>
          </h1>
        </div>

        {/* Filters & Search Control Panel */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-foreground/10 pb-6">
          
          {/* Type Filters - INCREASED FONT SIZES */}
        {/* Type Filters - STRONGER ACTIVE HIGHLIGHT */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold tracking-widest uppercase text-foreground/40 hidden md:block mr-3">
              Format:
            </span>
            
            {/* Landscape / Videos Button */}
            <button
              onClick={() => setSelectedType("landscape")}
              className={`text-xs tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-300 ${
                selectedType === "landscape" 
                  ? "bg-foreground text-background font-medium" // ACTIVE STATE: Solid background, inverted text
                  : "bg-transparent text-foreground/50 hover:bg-foreground/10 hover:text-foreground" // INACTIVE STATE
              }`}
            >
              Videos
            </button>

            {/* Portrait / Reels Button */}
            <button
              onClick={() => setSelectedType("portrate")}
              className={`text-xs tracking-widest uppercase px-4 py-2 rounded-full transition-all duration-300 ${
                selectedType === "portrate" 
                  ? "bg-foreground text-background font-medium" // ACTIVE STATE: Solid background, inverted text
                  : "bg-transparent text-foreground/50 hover:bg-foreground/10 hover:text-foreground" // INACTIVE STATE
              }`}
            >
              Reels
            </button>
          </div>

          <div className="relative w-full md:max-w-xs group">
            <input
              type="text"
              placeholder="Search Titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-b border-foreground/20 px-0 py-2 text-foreground text-sm tracking-widest placeholder-foreground/30 focus:outline-none focus:border-foreground transition-colors"
            />
            <svg 
              className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30 group-focus-within:text-foreground transition-colors" 
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Status Counter */}
        {!isLoading && (
          <div className="mb-8">
            <p className="text-xs tracking-widest uppercase text-foreground/40 font-medium">
              Showing {projects.length} {projects.length === 1 ? "Project" : "Projects"}
            </p>
          </div>
        )}

        {/* Dynamic Project Grid */}
        <div className="gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 items-start min-h-[50vh]">
          {isLoading ? (
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className={`w-full bg-foreground/[0.03] rounded-sm animate-pulse ${
                  i % 4 === 0 ? "aspect-[4/5]" : "aspect-video"
                }`}
              />
            ))
          ) : projects.length === 0 ? (
            <div className="col-span-full py-24 flex flex-col items-center justify-center border border-dashed border-foreground/20 bg-foreground/[0.01]">
              <p className="text-foreground/60 tracking-widest uppercase text-sm font-light mb-4">
                No projects found.
              </p>
              {(searchTerm) && (
                <button
                  onClick={handleClearFilters}
                  className="text-xs tracking-widest uppercase border-b border-foreground text-foreground pb-1"
                >
                  Clear Filters
                </button>
              )}
            </div>
          ) : (
            projects.map((project) => (
              <div
                key={project._id}
                onClick={() => handleWatchFilm(project)}
                className={`project-card group relative overflow-hidden rounded-sm bg-black cursor-pointer ${
                  project.type === "portrate" ? "aspect-[4/5]" : "aspect-video"
                }`}
              >
                <img
                  src={project.thumbnailUrl || "/placeholder.jpg"}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out will-change-transform"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <p className="text-white/70 text-[10px] tracking-[0.2em] uppercase font-medium mb-2 flex items-center gap-2">
                      {project.role || "Cinematography"}
                      {project.cameraUsed && (
                        <>
                          <span className="w-1 h-1 rounded-full bg-white/50" />
                          <span className="truncate max-w-[120px]">{project.cameraUsed}</span>
                        </>
                      )}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-light text-white leading-tight drop-shadow-md">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/30 bg-black/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 ease-out">
                  <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1 drop-shadow-lg" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedProject && (
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={handleCloseModal}
          embedCode={selectedProject.embedCode || ""}
          title={selectedProject.title}
        />
      )}
    </div>
  );
};

export default Page;