"use client";

import React, { useEffect, useState } from "react";
import { Github, FileText } from "lucide-react";
import { track } from "@vercel/analytics";
import { smoothScrollTo } from "./SmoothScroll";
import profileData from "@/data/profile.json";

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    smoothScrollTo(`#${id}`, -24);
  };

  const navItems = [
    { id: "start", label: "Home" },
    { id: "project", label: "Projects" },
    { id: "profil", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b border-[#E5E4DF] ${
        scrolled
          ? "bg-[#FAF9F6]/90 backdrop-blur-md shadow-[0_1px_12px_rgba(20,20,19,0.04)]"
          : "bg-[#FAF9F6]"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Left: Developer Name */}
        <button
          onClick={() => scrollTo("start")}
          className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#141413] hover:opacity-75 transition-opacity truncate focus:outline-none"
          title="Back to top"
        >
          {profileData.shortName || "NAJWA"} // {profileData.name.split(" ").slice(0, 2).join(" ")}
        </button>

        {/* Center: Clean Text Navigation */}
        <nav className="flex items-center gap-4 sm:gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-xs sm:text-sm transition-colors ${
                  isActive
                    ? "font-semibold text-[#141413]"
                    : "font-medium text-[#5C5C58] hover:text-[#141413]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: GitHub & Resume Quick Links */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("open_resume", { source: "navbar" })}
            className="flex items-center gap-1.5 text-xs font-medium text-[#5C5C58] hover:text-[#141413] transition-colors"
            title="Open Curriculum Vitae (PDF)"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </a>

          <a
            href={profileData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#141413] hover:opacity-75 transition-opacity"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
};
