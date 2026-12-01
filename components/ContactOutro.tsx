"use client";

import React from "react";
import profileData from "@/data/profile.json";
import { smoothScrollTo } from "./SmoothScroll";

export const ContactOutro: React.FC = () => {
  return (
    <footer className="w-full border-t border-[#E5E4DF] bg-[#FAF9F6] px-5 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C5C58]">
        <div>
          &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profileData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#141413] transition-colors"
          >
            Resume (PDF)
          </a>
          <button
            onClick={() => smoothScrollTo(0, 0)}
            className="font-medium text-[#141413] hover:opacity-75 transition-opacity"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};
