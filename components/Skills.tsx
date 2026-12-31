"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";
import { WindowChrome } from "./WindowChrome";

export function Skills() {
  return (
    <section id="skill" className="bg-blueprint py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <SelectionTitle prefix="skill &" highlighted="tools" />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.windowTitle}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <WindowChrome title={group.windowTitle} bodyClassName="p-4 sm:p-5">
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg bg-cream border border-black/8 px-3 py-1.5 text-xs sm:text-sm font-medium text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </WindowChrome>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
