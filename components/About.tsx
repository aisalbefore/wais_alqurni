"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_DATA } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";

export function About() {
  return (
    <section id="tentang" className="bg-cream pt-16 sm:pt-24 pb-12 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="max-w-[1200px] mx-auto px-4 sm:px-6"
      >
        <SelectionTitle prefix="tentang" highlighted="saya" />

        {/* Portrait with floating tech icons */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <div className="relative w-full max-w-[640px] sm:max-w-[820px] lg:max-w-[1040px] aspect-[3/4] overflow-hidden">
            <Image
              src="/images/about-portrait.png"
              alt="Potret Wais Alqurni dikelilingi ikon teknologi pemrograman"
              fill
              className="object-contain"
              sizes="(max-width: 640px) 96vw, (max-width: 1024px) 820px, 1040px"
            />
            {/* Soft frosted glass + cream fade at the bottom edge for smooth transition */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-gradient-to-t from-cream via-cream/70 to-transparent backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_35%,transparent_100%)]"
            />
          </div>
        </div>

        <div className="mt-10 sm:mt-12 w-full max-w-[640px] sm:max-w-[820px] lg:max-w-[1040px] mx-auto">
          <h2 className="font-display text-[44px] sm:text-[64px] lg:text-[84px] uppercase leading-[0.95] tracking-[0.01em] text-[#0A6CDC]">
            {ABOUT_DATA.highlights.name}
          </h2>

          <p className="mt-4 sm:mt-5 text-lg sm:text-[20px] lg:text-[22px] font-normal leading-[1.65] text-[#1C1C1E]">
            {ABOUT_DATA.paragraph}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
