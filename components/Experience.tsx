"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { EXPERIENCES_DATA, CERTIFICATES_DATA } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";
import { WindowChrome } from "./WindowChrome";

function MacFolderIcon() {
  return (
    <div
      className="flex flex-col items-start shrink-0 w-[52px] h-[44px]"
      aria-hidden="true"
    >
      <div className="w-[22px] h-[8px] bg-[#4FA9E8] rounded-t-[4px]" />
      <div className="w-[52px] h-[36px] bg-[#6EC1F5] rounded-[6px]" />
    </div>
  );
}

export function Experience() {
  return (
    <section
      id="pengalaman"
      className="relative bg-cream pt-16 sm:pt-24 pb-24 sm:pb-32 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
        <SelectionTitle prefix="jejak" highlighted="langkahku" />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Pengalaman Timeline Window */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <WindowChrome
              title="pengalaman"
              className="h-full"
              bodyClassName="p-6 sm:p-7"
            >
              <div className="relative">
                {/* Vertical timeline line */}
                <div
                  aria-hidden="true"
                  className="absolute left-[9px] top-3 bottom-6 w-[3px] bg-[#C8DEFA]"
                />

                <ul className="space-y-6">
                  {EXPERIENCES_DATA.map((item, idx) => (
                    <li
                      key={item.title}
                      className="relative flex items-start justify-between gap-4 pl-9"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-1 w-5 h-5 rounded-full border-4 border-[#0A84FF] ${
                          idx === 0 ? "bg-[#0A84FF]" : "bg-white"
                        }`}
                      />
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-[17px] font-semibold text-ink leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[13px] text-[#59595E] mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      {item.period && (
                        <span className="shrink-0 text-[13px] font-semibold text-[#0A6CDC] whitespace-nowrap pt-0.5">
                          {item.period}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </WindowChrome>
          </motion.div>

          {/* Sertifikat Folder List Window */}
          <motion.div
            id="sertifikat"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <WindowChrome
              title="sertifikat"
              className="h-full"
              bodyClassName="p-6 sm:p-7"
            >
              <ul className="space-y-4">
                {CERTIFICATES_DATA.map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <MacFolderIcon />
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-[18px] font-bold text-ink leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#59595E] mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </WindowChrome>
          </motion.div>
        </div>
      </div>

      {/* Bliss hill horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-32 sm:h-44 z-0 overflow-hidden [clip-path:ellipse(72%_100%_at_50%_100%)]"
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
