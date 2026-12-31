"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_DATA } from "@/data/portfolio";
import { WindowChrome } from "./WindowChrome";

const AI_ICONS = [
  {
    src: "/images/icon-copilot.png",
    alt: "Copilot",
    delay: 0,
    y: -6,
    rot: -12.3,
    lgStyle: "lg:left-[21.5%] lg:bottom-[20%] lg:w-[70px] lg:h-[70px]",
  },
  {
    src: "/images/icon-deepseek.png",
    alt: "DeepSeek",
    delay: 0.4,
    y: -9,
    rot: -12.3,
    lgStyle: "lg:left-[25%] lg:bottom-[28.5%] lg:w-[70px] lg:h-[70px]",
  },
  {
    src: "/images/icon-chatgpt.png",
    alt: "ChatGPT",
    delay: 0.8,
    y: -7,
    rot: 4.3,
    lgStyle: "lg:left-[30%] lg:bottom-[35%] lg:w-[68px] lg:h-[68px]",
  },
  {
    src: "/images/icon-claude.png",
    alt: "Claude",
    delay: 1.2,
    y: -10,
    rot: -17.8,
    lgStyle: "lg:left-[34%] lg:bottom-[41%] lg:w-[82px] lg:h-[82px]",
  },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative w-full bg-blueprint overflow-hidden"
    >
      {/* Background Pr Og Ra Mr glossy tiles (large, spanning behind portrait) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-10 sm:-top-16 lg:-top-24 flex justify-center opacity-45 select-none z-0"
      >
        <div className="relative w-[560px] sm:w-[980px] lg:w-[1480px] aspect-[16/10]">
          <Image
            src="/images/programr-tiles.png"
            alt=""
            fill
            className="object-contain"
            sizes="(max-width: 768px) 560px, 1480px"
          />
        </div>
      </div>

      {/* Responsive Stage: Stacked on Mobile/Tablet, Exact Figma Proportions on Desktop (lg) */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 pb-16 sm:pb-20 lg:p-0 lg:h-[940px]">
        {/* 1. halo.txt Window Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative z-30 lg:absolute lg:left-[4.5%] lg:top-[82px] w-full max-w-[380px] lg:w-[400px]"
        >
          <WindowChrome title={HERO_DATA.windowTitle} bodyClassName="p-6">
            <p className="text-2xl sm:text-[36px] font-bold text-ink tracking-[-0.04em] leading-tight">
              {HERO_DATA.greeting}
            </p>
            <h1 className="mt-2 inline-block relative bg-selection-bg px-2 text-2xl sm:text-[36px] font-bold tracking-[-0.04em] leading-tight text-ink">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-1 bg-selection-border"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 top-0 bottom-0 w-1 bg-selection-border"
              />
              {HERO_DATA.name}
              <span
                aria-hidden="true"
                className="absolute -top-2 -left-1.5 w-3.5 h-3.5 rounded-full bg-selection-border"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -right-1.5 w-3.5 h-3.5 rounded-full bg-selection-border"
              />
            </h1>
            <p className="mt-3 text-lg sm:text-[24px] font-medium text-ink leading-snug">
              {HERO_DATA.role}
            </p>
          </WindowChrome>
        </motion.div>

        {/* 2. Tilted Notification Badge */}
        <div className="relative z-30 mt-5 lg:mt-0 lg:absolute lg:left-[4%] lg:top-[480px] rotate-[3deg] bg-white/92 rounded-[20px] px-[18px] py-4 shadow-[0_16px_40px_rgba(0,0,0,0.25)] max-w-[283px]">
          <p className="text-[13px] font-normal text-ink-muted leading-4">
            {HERO_DATA.campusLabel}
          </p>
          <p className="mt-1 text-[17px] font-bold text-ink leading-5">
            {HERO_DATA.campusTitle}
          </p>
        </div>

        {/* 3. 4 Floating Animated Glossy AI Icons */}
        <div
          aria-hidden="true"
          className="relative z-30 flex items-center gap-3 mt-5 lg:mt-0 lg:contents"
        >
          {AI_ICONS.map((icon, i) => (
            <motion.div
              key={icon.alt}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, icon.y, 0],
                      rotate: [icon.rot, icon.rot + 4, icon.rot],
                    }
              }
              transition={{
                duration: 3.2 + i * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: icon.delay,
              }}
              className={`relative lg:absolute ${icon.lgStyle} w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden shadow-[0_10px_22px_rgba(0,0,0,0.28)] z-30`}
            >
              <Image
                src={icon.src}
                alt={icon.alt}
                fill
                className="object-cover"
                sizes="86px"
              />
            </motion.div>
          ))}
        </div>

        {/* 4. Lihat proyek saya Bubble (above portrait on mobile, right side on desktop) */}
        <div className="flex justify-start lg:block">
          <motion.a
            href="#proyek"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="relative z-30 mt-5 lg:mt-0 lg:absolute lg:left-[63%] lg:top-[520px] -rotate-[4deg] inline-flex items-center gap-2 rounded-[24px] rounded-br-[4px] bg-[#0A6CDC] hover:bg-accent-hover text-white font-normal text-base sm:text-[20px] px-5 py-3 min-h-[44px] shadow-lg transition-transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>{HERO_DATA.projectBubbleText}</span>
            <span aria-hidden="true">👇</span>
          </motion.a>
        </div>

        {/* 5. Center Portrait (tucked behind the green hill on both mobile and desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative z-10 mx-auto mt-2 lg:mt-0 w-[300px] sm:w-[440px] lg:w-[660px] aspect-square lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:bottom-[120px]"
        >
          <Image
            src="/images/wais-portrait.png"
            alt="Foto profil Wais Alqurni mengenakan kemeja biru dan kacamata bening"
            fill
            priority
            fetchPriority="high"
            className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.28)]"
            sizes="(max-width: 640px) 300px, 600px"
          />
        </motion.div>

        {/* 6. Statue of Liberty (tall on the right, tilted -8.2deg) */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute right-[-20px] lg:right-[1%] bottom-[20px] lg:bottom-[20px] w-[260px] lg:w-[460px] h-[460px] lg:h-[860px] z-10 -rotate-[8.2deg]"
        >
          <Image
            src="/images/statue-liberty.png"
            alt=""
            fill
            className="object-contain object-bottom drop-shadow-[0_12px_20px_rgba(0,0,0,0.25)]"
            sizes="430px"
          />
        </div>
      </div>

      {/* 7. Download CV glossy pill button anchored on the hill crest */}
      <div className="absolute bottom-8 sm:bottom-12 lg:bottom-[72px] left-1/2 -translate-x-1/2 z-30">
        <a
          href="/cv-wais-alqurni.pdf"
          download="CV-Wais-Alqurni.pdf"
          aria-label={HERO_DATA.cvLabel}
          className="relative block w-[270px] sm:w-[340px] lg:w-[400px] h-[112px] sm:h-[140px] lg:h-[164px] transition-transform hover:-translate-y-1 hover:scale-105 active:translate-y-0 active:scale-95 focus-visible:rounded-full"
        >
          <Image
            src="/images/download-cv-pill.png"
            alt="Download CV"
            fill
            className="object-contain scale-125 drop-shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
            sizes="(max-width: 640px) 270px, (max-width: 1024px) 340px, 400px"
          />
        </a>
      </div>

      {/* 8. Curved Windows XP Bliss green hill horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-28 sm:h-36 lg:h-40 z-20 overflow-hidden [clip-path:ellipse(72%_100%_at_50%_100%)]"
      >
        <Image
          src="/images/bliss-hill.png"
          alt=""
          fill
          className="object-cover object-[50%_60%]"
          sizes="100vw"
        />
      </div>
    </section>
  );
}
