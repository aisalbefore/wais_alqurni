"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PROJECTS_DATA } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";

function FolderGraphic({ active }: { active: boolean }) {
  return (
    <div
      className={`relative w-20 h-16 sm:w-24 sm:h-[74px] transition-transform duration-200 ${
        active ? "scale-105" : "group-hover:scale-105"
      }`}
      aria-hidden="true"
    >
      <div className="w-[42%] h-[22%] bg-[#A9CBF0] rounded-t-md ml-1" />
      <div className="w-full h-[80%] -mt-[2%] bg-[#7FAEE0] rounded-lg shadow-sm" />
    </div>
  );
}

export function Projects() {
  const [activeId, setActiveId] = useState(PROJECTS_DATA[0].id);

  const activeProject =
    PROJECTS_DATA.find((p) => p.id === activeId) ?? PROJECTS_DATA[0];

  return (
    <section
      id="proyek"
      className="relative bg-cream py-16 sm:py-24 overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(to right, #DDD9CF 1px, transparent 1px), linear-gradient(to bottom, #DDD9CF 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <SelectionTitle prefix="proyek" highlighted="favorit" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-[18px] bg-[#F2F2F2] shadow-[0_12px_32px_rgba(0,0,0,0.14)] border border-black/8 overflow-hidden"
        >
          {/* Finder Window Top Bar */}
          <div className="h-14 sm:h-16 px-5 sm:px-6 flex items-center border-b border-[#CDCDD1] bg-[#F2F2F2]">
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="w-4 h-4 rounded-full bg-[#FF5F57] inline-block" />
              <span className="w-4 h-4 rounded-full bg-[#FEBC2E] inline-block" />
              <span className="w-4 h-4 rounded-full bg-[#28C840] inline-block" />
            </div>
          </div>

          {/* Finder Body: Sidebar + Preview */}
          <div className="flex flex-col md:flex-row">
            {/* Sidebar Folder List */}
            <div
              role="tablist"
              aria-label="Daftar folder proyek"
              className="w-full md:w-[280px] shrink-0 bg-white border-b md:border-b-0 md:border-r border-[#CDCDD1] p-4 grid grid-cols-2 md:flex md:flex-col gap-3"
            >
              {PROJECTS_DATA.map((project) => {
                const isActive = project.id === activeProject.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    id={`tab-${project.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${project.id}`}
                    onClick={() => setActiveId(project.id)}
                    className={`group flex flex-col items-center justify-center rounded-xl p-3 sm:p-4 min-h-[112px] transition-colors ${
                      isActive ? "bg-[#F4F7FC]" : "hover:bg-[#F7F7F8]"
                    }`}
                  >
                    <FolderGraphic active={isActive} />
                    <span
                      className={`mt-2.5 px-2.5 py-1 rounded-[7px] text-xs sm:text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#0A6CDC] text-white"
                          : "text-ink group-hover:text-[#0A6CDC]"
                      }`}
                    >
                      {project.windowTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Main Preview Pane */}
            <div
              role="tabpanel"
              id={`panel-${activeProject.id}`}
              aria-labelledby={`tab-${activeProject.id}`}
              className="flex-1 p-5 sm:p-8 flex flex-col justify-between"
            >
              {/* Framed Preview Canvas */}
              <div className="w-full flex justify-center">
                {activeProject.screenshotSrc ? (
                  <div className="w-fit max-w-full rounded-[4px] bg-[#DCDCDC] p-2 sm:p-2.5">
                    <Image
                      src={activeProject.screenshotSrc}
                      alt={activeProject.title}
                      width={1200}
                      height={900}
                      sizes="(max-width: 768px) 92vw, 840px"
                      className="block w-auto max-w-full max-h-[560px] h-auto rounded-[2px]"
                    />
                  </div>
                ) : (
                  <div className="w-full rounded-[4px] bg-[#DCDCDC] p-2 sm:p-2.5">
                    <div
                      style={{ backgroundColor: activeProject.previewColor }}
                      className="w-full min-h-[260px] sm:min-h-[380px] rounded-[2px] p-6 sm:p-10 flex flex-col justify-between text-white"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-md bg-black/25 px-3 py-1 text-xs font-semibold">
                          {activeProject.role}
                        </span>
                        <span className="font-mono text-xs text-white/90">
                          {activeProject.filename}
                        </span>
                      </div>

                      <div className="my-6 max-w-2xl">
                        <p className="text-base sm:text-xl font-medium leading-relaxed text-white">
                          {activeProject.description}
                        </p>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-sm">
                        {activeProject.highlights.map((item) => (
                          <li
                            key={item}
                            className="rounded-lg bg-black/20 px-3 py-2 text-white/95 leading-snug"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Meta */}
              <div className="mt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-2xl sm:text-[36px] lg:text-[44px] font-extrabold text-ink leading-tight tracking-tight">
                    {activeProject.windowTitle.replace(/_/g, " ")}
                  </h3>
                  <span className="text-xs sm:text-sm font-semibold text-[#0A6CDC]">
                    {activeProject.role}
                  </span>
                </div>
                <p className="mt-2 text-lg sm:text-2xl font-medium text-ink leading-snug">
                  {activeProject.title}
                </p>
                <p className="mt-2 text-sm sm:text-base text-[#3A3A3C] leading-relaxed">
                  {activeProject.description}
                </p>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#59595E]">
                  {activeProject.techStack}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
