"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, Github, Linkedin, FileText, Check, Copy, MapPin, GraduationCap } from "lucide-react";
import { track } from "@vercel/analytics";
import profileData from "@/data/profile.json";

export const ProfileSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    track("copy_email");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="profil"
      className="w-full py-10 px-5 sm:px-8 border-t border-[#E5E4DF]"
    >
      <div className="max-w-5xl mx-auto">
        {/* 3-Column Bottom Grid: About | Experience | Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Column 1: About */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-base font-bold text-[#141413]">
              About
            </h2>

            <div className="flex items-start gap-3.5">
              <p className="text-xs text-[#5C5C58] leading-relaxed flex-1">
                {profileData.bio}
              </p>
              <div className="relative w-12 h-12 rounded-full bg-[#EAE7E0] border border-[#E5E4DF] overflow-hidden shrink-0">
                <Image
                  src="/assets/images/profile-contact.jpg"
                  alt={profileData.name}
                  fill
                  className="object-cover object-[center_20%]"
                />
              </div>
            </div>

            <div className="pt-2 space-y-1.5 text-[11px] text-[#5C5C58]">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8E8E87] shrink-0" />
                <span>{profileData.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-[#8E8E87] shrink-0" />
                <span>Informatics, Univ. of Muhammadiyah Malang (GPA 3.55/4.00)</span>
              </div>
            </div>
          </div>

          {/* Column 2: Experience */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-base font-bold text-[#141413]">
              Experience
            </h2>

            <div className="relative pl-4 border-l border-[#E5E4DF] space-y-5">
              {profileData.experiences.map((exp, idx) => (
                <div key={idx} className="relative">
                  <span
                    className={`absolute -left-[20.5px] top-1.5 w-2 h-2 rounded-full border ${
                      idx === 0
                        ? "bg-[#141413] border-[#141413]"
                        : "bg-[#FAF9F6] border-[#8E8E87]"
                    }`}
                  />
                  <h3 className="text-xs font-semibold text-[#141413] leading-snug">
                    {exp.role}
                  </h3>
                  <div className="text-[11px] text-[#5C5C58] mt-0.5">
                    {exp.company} · {exp.period}
                  </div>
                  <p className="text-[11px] text-[#8E8E87] mt-1 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div id="contact" className="md:col-span-4 space-y-4">
            <h2 className="text-base font-bold text-[#141413]">
              Contact
            </h2>

            <p className="text-xl sm:text-2xl font-bold text-[#141413] tracking-tight leading-snug">
              Let&apos;s build
              <span className="block">something useful.</span>
            </p>

            {/* Primary Contact Button (Copy Email) */}
            <button
              onClick={handleCopyEmail}
              className="w-full py-2.5 px-4 rounded-lg bg-[#141413] hover:bg-[#27272A] text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Email Copied ({profileData.email})</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-[11px] text-[#5C5C58] px-0.5">
              <span className="font-mono truncate">{profileData.email}</span>
              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 text-[#141413] hover:underline shrink-0 ml-2"
                title="Copy email address"
              >
                <Copy className="w-3 h-3" />
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Social & Resume Links */}
            <div className="pt-2 space-y-2 border-t border-[#E5E4DF]">
              <a
                href={profileData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium text-[#5C5C58] hover:text-[#141413] transition-colors"
              >
                <Github className="w-4 h-4 text-[#141413]" />
                <span>GitHub</span>
              </a>

              <a
                href={profileData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-medium text-[#5C5C58] hover:text-[#141413] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#141413]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("open_resume", { source: "contact_section" })}
                className="flex items-center gap-2 text-xs font-medium text-[#5C5C58] hover:text-[#141413] transition-colors"
              >
                <FileText className="w-4 h-4 text-[#141413]" />
                <span>Curriculum Vitae (PDF)</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
