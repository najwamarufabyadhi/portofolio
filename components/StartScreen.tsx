"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import profileData from "@/data/profile.json";
import { smoothScrollTo } from "./SmoothScroll";

interface StartScreenProps {
  onStartClick: () => void;
  onOptionsClick: () => void;
}

const getBadgeStyle = (name: string): { abbr: string; bg: string; text: string } => {
  const lower = name.toLowerCase();
  if (lower.includes("python")) return { abbr: "Py", bg: "bg-[#3776AB]/15", text: "text-[#2B5B84]" };
  if (lower.includes("sql") && !lower.includes("postgre")) return { abbr: "SQL", bg: "bg-[#F59E0B]/15", text: "text-[#B45309]" };
  if (lower.includes("pandas")) return { abbr: "Pd", bg: "bg-[#150458]/10", text: "text-[#150458]" };
  if (lower.includes("cnn") || lower.includes("transfer")) return { abbr: "AI", bg: "bg-[#8B5CF6]/15", text: "text-[#6D28D9]" };
  if (lower.includes("scikit")) return { abbr: "ML", bg: "bg-[#F97316]/15", text: "text-[#C2410C]" };
  if (lower.includes("pytorch")) return { abbr: "Pt", bg: "bg-[#EE4C2C]/15", text: "text-[#C2410C]" };
  if (lower.includes("react")) return { abbr: "Re", bg: "bg-[#06B6D4]/15", text: "text-[#0E7490]" };
  if (lower.includes("next")) return { abbr: "Nx", bg: "bg-[#141413]/10", text: "text-[#141413]" };
  if (lower.includes("typescript")) return { abbr: "TS", bg: "bg-[#3178C6]/15", text: "text-[#235A97]" };
  if (lower.includes("tailwind")) return { abbr: "TW", bg: "bg-[#38BDF8]/15", text: "text-[#0369A1]" };
  if (lower.includes("html")) return { abbr: "H5", bg: "bg-[#E34F26]/15", text: "text-[#B91C1C]" };
  if (lower.includes("vue")) return { abbr: "Vu", bg: "bg-[#42B883]/15", text: "text-[#15803D]" };
  if (lower.includes("node")) return { abbr: "JS", bg: "bg-[#539E43]/15", text: "text-[#2F6B24]" };
  if (lower.includes("express")) return { abbr: "Ex", bg: "bg-[#141413]/10", text: "text-[#141413]" };
  if (lower.includes("fastapi")) return { abbr: "FA", bg: "bg-[#009688]/15", text: "text-[#0F766E]" };
  if (lower.includes("rest")) return { abbr: "API", bg: "bg-[#6366F1]/15", text: "text-[#4338CA]" };
  if (lower.includes("postgre")) return { abbr: "PG", bg: "bg-[#336791]/15", text: "text-[#274E6E]" };
  if (lower.includes("supabase")) return { abbr: "SB", bg: "bg-[#3ECF8E]/15", text: "text-[#047857]" };
  if (lower.includes("redis")) return { abbr: "Rd", bg: "bg-[#DC382D]/15", text: "text-[#B91C1C]" };
  if (lower.includes("vercel")) return { abbr: "Vc", bg: "bg-[#141413]/10", text: "text-[#141413]" };
  if (lower.includes("git")) return { abbr: "Git", bg: "bg-[#F05032]/15", text: "text-[#C2410C]" };
  if (lower.includes("docker")) return { abbr: "Dk", bg: "bg-[#2496ED]/15", text: "text-[#1D4ED8]" };
  if (lower.includes("linux")) return { abbr: "Sh", bg: "bg-[#5C5C58]/15", text: "text-[#3F3F46]" };
  if (lower.includes("postman")) return { abbr: "Pm", bg: "bg-[#FF6C37]/15", text: "text-[#C2410C]" };
  return { abbr: name.slice(0, 2).toUpperCase(), bg: "bg-[#EFECE6]", text: "text-[#141413]" };
};

export const StartScreen: React.FC<StartScreenProps> = ({
  onStartClick,
  onOptionsClick,
}) => {
  // Curated core tech stack for a clean, scannable hero strip
  const coreTechNames = new Set([
    "TypeScript",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "PyTorch / TensorFlow",
    "PostgreSQL",
    "Supabase",
    "Docker",
    "Git & GitHub",
    "Vercel",
  ]);

  const allSkills = [
    ...(profileData.techStack?.frontend || []),
    ...(profileData.techStack?.backend || []),
    ...(profileData.techStack?.dataAi || []),
    ...(profileData.techStack?.database || []),
    ...(profileData.techStack?.devops || []),
  ].filter(
    (skill, index, self) =>
      coreTechNames.has(skill.name) &&
      index === self.findIndex((s) => s.name === skill.name)
  );

  return (
    <section id="start" className="w-full pt-10 sm:pt-14 pb-10 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Hero Split Layout */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8 md:gap-12"
        >
          {/* Left Column: Greeting, Title, Tagline & CTAs */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#141413] leading-[1.15]">
              Hey, I&apos;m {profileData.shortName || profileData.name}.
              <span className="block mt-1">{profileData.title.replace(" // ", " & ")}.</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-[#5C5C58] leading-relaxed max-w-xl mx-auto md:mx-0">
              {profileData.tagline}
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-3">
              <button
                onClick={onStartClick}
                className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-xs sm:text-sm font-medium hover:bg-[#27272A] transition-colors shadow-sm"
              >
                View Projects
              </button>

              <button
                onClick={() => smoothScrollTo("#contact", -24)}
                className="px-5 py-2.5 rounded-lg bg-white border border-[#E5E4DF] text-[#141413] text-xs sm:text-sm font-medium hover:bg-[#EFECE6] transition-colors"
              >
                Get in Touch
              </button>

              <button
                onClick={onOptionsClick}
                className="px-4 py-2.5 rounded-lg text-[#5C5C58] hover:text-[#141413] text-xs sm:text-sm font-medium underline underline-offset-4 transition-colors"
              >
                Resume &amp; Summary
              </button>
            </div>
          </div>

          {/* Right Column: Circular Portrait + Status Pill */}
          <div className="shrink-0 flex flex-col items-center">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#EAE7E0] p-1 border border-[#E5E4DF] overflow-hidden shadow-sm">
              <Image
                src="/assets/images/profile-hero.jpg"
                alt={profileData.name}
                fill
                priority
                className="object-cover object-[center_15%] rounded-full"
              />
            </div>

            <div className="mt-3.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFECE6] border border-[#E5E4DF] text-[11px] font-medium text-[#5C5C58]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>{profileData.badge}</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Impact Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {[
            { value: "6", label: "Live Production Apps" },
            { value: "93%", label: "Max DL Model Accuracy" },
            { value: "100k+", label: "Data Records Processed" },
            { value: "3.55", label: "Informatics GPA (4.00)" },
          ].map((metric) => (
            <div
              key={metric.label}
              className="px-4 py-3 rounded-xl bg-white border border-[#E5E4DF] flex flex-col"
            >
              <span className="text-lg sm:text-xl font-bold tracking-tight text-[#141413]">
                {metric.value}
              </span>
              <span className="text-[11px] text-[#5C5C58] mt-0.5">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Tech Stack Strip */}
        <div className="mt-8 pt-8 border-t border-[#E5E4DF]">
          <h2 className="text-sm font-semibold text-[#141413] mb-3.5">
            Tech stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill) => {
              const badge = getBadgeStyle(skill.name);
              return (
                <div
                  key={skill.name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E5E4DF] text-xs font-medium text-[#141413] shadow-[0_1px_2px_rgba(20,20,19,0.03)]"
                  title={`${skill.name} (${skill.level})`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-5 h-5 rounded text-[10px] font-mono font-bold ${badge.bg} ${badge.text}`}
                  >
                    {badge.abbr}
                  </span>
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
