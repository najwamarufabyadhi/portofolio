"use client";

import React, { useEffect } from "react";
import { X, Download, CheckCircle2, Terminal, Cpu, ExternalLink } from "lucide-react";
import profileData from "@/data/profile.json";

interface OptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OptionsModal: React.FC<OptionsModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#FAF9F6] border border-[#E5E4DF] rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#E5E4DF] pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#141413]" />
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[#141413]">
              Executive Summary &amp; Resume
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#5C5C58] hover:text-[#141413] hover:bg-[#EFECE6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-6" data-lenis-prevent>
          {/* Identity & Core Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {profileData.stats.map((s) => (
              <div
                key={s.label}
                className="p-3 rounded-xl bg-white border border-[#E5E4DF] text-center"
              >
                <div className="text-lg font-bold text-[#141413]">{s.value}</div>
                <div className="text-[10px] font-mono text-[#5C5C58] uppercase mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Key Competency Summary */}
          <div className="p-4 rounded-xl bg-white border border-[#E5E4DF]">
            <h4 className="text-xs font-bold text-[#141413] tracking-wide uppercase mb-2.5 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-[#5C5C58]" />
              Core Capabilities
            </h4>
            <ul className="space-y-2 text-xs text-[#5C5C58]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Next.js App Router, React 18+, TypeScript, and Tailwind CSS architecture.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>RESTful APIs, PostgreSQL, Supabase, Redis rate-limiting, and Python ML/CNN systems.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Automated Git CI/CD deployment pipelines on Vercel with &lt; 1s latency.</span>
              </li>
            </ul>
          </div>

          {/* Keyboard Navigation Map */}
          <div className="p-3.5 rounded-xl bg-[#EFECE6] border border-[#E5E4DF]">
            <div className="text-[11px] font-semibold text-[#141413] uppercase tracking-wider mb-2">
              Keyboard Shortcuts
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-mono text-[#5C5C58]">
              <div><kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E4DF] text-[#141413] font-bold">1</kbd> Home</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E4DF] text-[#141413] font-bold">2</kbd> About</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E4DF] text-[#141413] font-bold">3</kbd> Projects</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E4DF] text-[#141413] font-bold">4</kbd> Contact</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E4DF] text-[#141413] font-bold">O</kbd> Summary</div>
              <div><kbd className="px-1.5 py-0.5 rounded bg-white border border-[#E5E4DF] text-[#141413] font-bold">ESC</kbd> Close</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-[#E5E4DF]">
            <span className="text-xs font-mono text-[#8E8E87]">
              Press ESC to close
            </span>

            <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-lg bg-white border border-[#E5E4DF] hover:bg-[#EFECE6] text-[#141413] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View PDF</span>
              </a>

              <a
                href={profileData.resumeUrl}
                download="Curriculum_Vitae_Muhammad_Najwa_Maruf_Abyadhi.pdf"
                className="flex-1 sm:flex-none px-5 py-2.5 rounded-lg bg-[#141413] hover:bg-[#27272A] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
