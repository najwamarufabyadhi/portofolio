"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { StartScreen } from "@/components/StartScreen";
import { ProfileSection } from "@/components/ProfileSection";
import { ProjectShowcase, Project } from "@/components/ProjectShowcase";
import { ContactOutro } from "@/components/ContactOutro";
import { OptionsModal } from "@/components/OptionsModal";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { SmoothScroll, smoothScrollTo } from "@/components/SmoothScroll";

export default function Home() {
  const [activeSection, setActiveSection] = useState<string>("start");
  const [isOptionsOpen, setIsOptionsOpen] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const sections = ["start", "project", "profil", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === "1" || key === "s") {
        smoothScrollTo("#start", 0);
      } else if (key === "2" || key === "p") {
        smoothScrollTo("#profil", -24);
      } else if (key === "3" || key === "r") {
        smoothScrollTo("#project", -24);
      } else if (key === "4" || key === "c") {
        smoothScrollTo("#contact", -24);
      } else if (key === "o" || key === "?") {
        setIsOptionsOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleStartClick = () => {
    smoothScrollTo("#project", -24);
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141413] sm:py-8 sm:px-4 md:px-6">
      <SmoothScroll />

      {/* Centered Minimalist Paper Sheet Container */}
      <main className="max-w-5xl mx-auto bg-[#FAF9F6] sm:rounded-2xl sm:border sm:border-[#E5E4DF] sm:shadow-[0_20px_60px_-15px_rgba(20,20,19,0.08)] overflow-x-clip">
        {/* Clean Minimalist Header */}
        <Navbar activeSection={activeSection} />

        {/* Hero & Tech Stack Strip */}
        <StartScreen
          onStartClick={handleStartClick}
          onOptionsClick={() => setIsOptionsOpen(true)}
        />

        {/* Featured Projects (3-Column Grid) */}
        <ProjectShowcase onSelectProject={(p) => setSelectedProject(p)} />

        {/* 3-Column Bottom Section: About | Experience | Contact */}
        <ProfileSection />

        {/* Clean Minimalist Footer */}
        <ContactOutro />
      </main>

      {/* Modals */}
      <OptionsModal
        isOpen={isOptionsOpen}
        onClose={() => setIsOptionsOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
