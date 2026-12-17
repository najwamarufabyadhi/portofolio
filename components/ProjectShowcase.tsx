"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, Github, Search } from "lucide-react";
import { motion } from "framer-motion";
import { track } from "@vercel/analytics";
import initialProjects from "@/data/projects.json";

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  badge: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  highlights?: string[];
}

export const resolveThumbnail = (src?: string): string => {
  if (!src) return "/assets/images/projects/project-data-analytics.svg";
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) {
    return src;
  }
  return `/${src}`;
};

interface ProjectShowcaseProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAll, setShowAll] = useState<boolean>(false);

  const categories = ["ALL", "FULL STACK", "AI & DATA"];

  const filteredProjects = useMemo(() => {
    const isDefaultView = selectedCategory === "ALL" && searchQuery.trim() === "";
  const displayedProjects =
    isDefaultView && !showAll ? filteredProjects.slice(0, 6) : filteredProjects;

  return (initialProjects as Project[]).filter((p) => {
      const matchCat =
        selectedCategory === "ALL" ||
        (selectedCategory === "AI & DATA" &&
          (p.category.toUpperCase().includes("AI") ||
            p.category.toUpperCase().includes("DATA"))) ||
        p.category.toUpperCase().includes(selectedCategory);
      const matchQuery =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.technologies.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const isDefaultView = selectedCategory === "ALL" && searchQuery.trim() === "";
  const displayedProjects =
    isDefaultView && !showAll ? filteredProjects.slice(0, 6) : filteredProjects;

  return (
    <section
      id="project"
      className="w-full py-10 px-5 sm:px-8 border-t border-[#E5E4DF]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#141413]">
              Featured projects
            </h2>
            <p className="text-xs text-[#5C5C58] mt-0.5">
              Project recap — click any card for architecture details &amp; live demos.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#8E8E87]" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-44 pl-8 pr-3 py-1.5 rounded-lg bg-white border border-[#E5E4DF] focus:border-[#141413] text-xs text-[#141413] placeholder:text-[#8E8E87] outline-none transition-colors"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-1 bg-[#EFECE6] p-1 rounded-lg border border-[#E5E4DF]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#141413] text-white shadow-sm"
                      : "text-[#5C5C58] hover:text-[#141413]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Minimalist 3-Column Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="w-full py-16 text-center text-[#5C5C58] text-xs font-mono border border-dashed border-[#E5E4DF] rounded-xl bg-white">
            No projects found matching your filter or search.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedProjects.map((project, idx) => {
                const isLive = Boolean(project.liveUrl && project.liveUrl !== project.repoUrl);
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.2) }}
                    onClick={() => {
                      track("view_project", { title: project.title, category: project.category });
                      onSelectProject(project);
                    }}
                    className="bento-card group rounded-xl overflow-hidden flex flex-col justify-between cursor-pointer"
                  >
                    {/* Thumbnail Preview Frame */}
                    <div className="p-2.5 bg-[#EFECE6] border-b border-[#E5E4DF]">
                      <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-white border border-[#E5E4DF]">
                        <Image
                          src={resolveThumbnail(project.thumbnail)}
                          alt={project.title}
                          width={800}
                          height={500}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/95 backdrop-blur-sm border border-[#E5E4DF] text-[10px] font-mono font-semibold text-[#141413]">
                          {project.badge}
                        </span>
                        {isLive && (
                          <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#E5E4DF] text-[10px] font-mono font-medium text-[#141413]">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>Live</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-4 flex flex-col justify-between flex-grow bg-white">
                      <div>
                        <h3 className="text-sm font-bold text-[#141413] tracking-tight uppercase line-clamp-2 group-hover:underline underline-offset-2">
                          {project.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#5C5C58] line-clamp-2 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#E5E4DF]">
                        <div className="text-[11px] font-mono text-[#5C5C58] truncate mb-2.5">
                          {project.technologies.slice(0, 3).join(" · ")}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413]">
                            <span>View Project</span>
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>

                          <div
                            className="flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-md text-[#5C5C58] hover:text-[#141413] hover:bg-[#EFECE6] transition-colors"
                              title="Source Code (GitHub)"
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                            {isLive && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-md text-[#5C5C58] hover:text-[#141413] hover:bg-[#EFECE6] transition-colors"
                                title="Live Demo"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {isDefaultView && filteredProjects.length > 6 && (
              <div className="mt-7 flex justify-center">
                <button
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white border border-[#E5E4DF] hover:bg-[#EFECE6] text-xs font-semibold text-[#141413] transition-colors shadow-sm"
                >
                  {showAll ? (
                    <>
                      <span>Show featured projects only</span>
                      <ChevronUp className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>View all {filteredProjects.length} projects (incl. AI &amp; Data)</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
