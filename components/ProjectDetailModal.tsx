"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ExternalLink, Github, CheckCircle2, Zap } from "lucide-react";
import { Project, resolveThumbnail } from "./ProjectShowcase";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF9F6] border border-[#E5E4DF] rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E5E4DF] bg-white">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md bg-[#EFECE6] border border-[#E5E4DF] text-[11px] font-mono text-[#141413] font-semibold">
              {project.badge}
            </span>
            <span className="text-xs font-mono text-[#5C5C58] uppercase">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5C5C58] hover:text-[#141413] hover:bg-[#EFECE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content with data-lenis-prevent to avoid smooth scroll conflict */}
        <div className="p-6 overflow-y-auto space-y-6" data-lenis-prevent>
          {/* Big Preview Image */}
          <div className="p-2 bg-[#EFECE6] rounded-xl border border-[#E5E4DF]">
            <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden bg-white border border-[#E5E4DF]">
              <Image
                src={resolveThumbnail(project.thumbnail)}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Title & Description */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-[#141413] tracking-tight mb-2">
              {project.title}
            </h3>
            <p className="text-[#5C5C58] text-sm leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Architectural Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="p-4 rounded-xl bg-white border border-[#E5E4DF]">
              <h4 className="text-xs font-bold text-[#141413] tracking-wider uppercase mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#141413]" />
                Technical Highlights
              </h4>
              <div className="space-y-2.5">
                {project.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#5C5C58]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-bold text-[#5C5C58] tracking-wider uppercase mb-2.5">
              Technologies Deployed
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-white border border-[#E5E4DF] text-[#141413]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="p-5 border-t border-[#E5E4DF] bg-white flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs font-mono text-[#8E8E87] hidden sm:block">
            {project.liveUrl.includes("vercel.app") ? "STATUS: 200 LIVE ON VERCEL" : "STATUS: REPOSITORY ACTIVE"}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-white border border-[#E5E4DF] hover:bg-[#EFECE6] text-[#141413] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>

            {project.liveUrl && project.liveUrl !== project.repoUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-[#141413] hover:bg-[#27272A] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
