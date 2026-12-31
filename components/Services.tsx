"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SERVICES_DATA, type ServiceItem } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";

function CardIllustration({ id }: { id: ServiceItem["id"] }) {
  switch (id) {
    case "web":
      return (
        <div className="w-full h-[112px] rounded-lg bg-white p-2 flex flex-col gap-2 shadow-sm">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
            <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
            <span className="w-2 h-2 rounded-full bg-[#28C840]" />
          </div>
          <div className="w-full h-9 rounded bg-[#0A84FF] p-1.5 flex flex-col justify-center gap-1">
            <div className="w-3/5 h-1.5 rounded-full bg-white" />
            <div className="w-2/5 h-1 rounded-full bg-white/70" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="h-6 rounded bg-[#E8EEFC]" />
            <div className="h-6 rounded bg-[#E8EEFC]" />
            <div className="h-6 rounded bg-[#E8EEFC]" />
          </div>
          <div className="space-y-1">
            <div className="w-4/5 h-1 rounded-full bg-[#DDDDDD]" />
            <div className="w-3/5 h-1 rounded-full bg-[#DDDDDD]" />
          </div>
        </div>
      );
    case "uiux":
      return (
        <div className="w-full h-[112px] flex items-center justify-between gap-2">
          <div className="w-[62%] h-full rounded-lg bg-white p-2 flex flex-col gap-1.5 shadow-sm">
            <div className="w-full h-7 rounded bg-[#FFD6DF]" />
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FF375F]" />
              <div className="flex-1 h-1.5 rounded-full bg-[#DDDDDD]" />
            </div>
            <div className="w-full h-3 rounded bg-[#EEEEEE]" />
            <div className="w-full h-3.5 rounded bg-[#FF375F] mt-auto" />
          </div>
          <div className="w-[34%] h-full flex flex-col items-center justify-between py-1">
            <div className="w-9 h-9 rounded-lg bg-[#FF375F] border-2 border-white" />
            <div className="w-9 h-9 rounded-lg bg-[#FFD60A] border-2 border-white" />
            <div className="w-9 h-5 rounded bg-[#111111]" />
          </div>
        </div>
      );
    case "db":
      return (
        <div className="w-full h-[112px] flex flex-col items-center justify-center gap-2">
          {[0, 1, 2].map((idx) => (
            <div
              key={idx}
              className="w-[74%] h-6 rounded-md bg-white border-2 border-[#FF9F0A] px-2 flex items-center gap-1.5 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#FF9F0A]" />
              <span className="w-2 h-2 rounded-full bg-[#FF9F0A]" />
            </div>
          ))}
        </div>
      );
    case "mobile":
      return (
        <div className="w-full h-[112px] flex items-center justify-center">
          <div className="w-[58%] h-full rounded-xl bg-[#111111] p-1.5 flex flex-col">
            <div className="w-full h-full rounded-lg bg-white p-1.5 flex flex-col items-center gap-1.5">
              <div className="w-6 h-1 rounded-full bg-[#111111]" />
              <div className="w-full h-5 rounded bg-[#5E5CE6]" />
              <div className="grid grid-cols-3 gap-1 w-full">
                <span className="h-3 rounded bg-[#FF9F0A]" />
                <span className="h-3 rounded bg-[#30D158]" />
                <span className="h-3 rounded bg-[#0A84FF]" />
                <span className="h-3 rounded bg-[#FF375F]" />
                <span className="h-3 rounded bg-[#40C8E0]" />
                <span className="h-3 rounded bg-[#BF5AF2]" />
              </div>
              <div className="w-8 h-1 rounded-full bg-[#111111] mt-auto" />
            </div>
          </div>
        </div>
      );
    case "iot":
      return (
        <div className="w-full h-[112px] flex flex-col items-center justify-between py-1">
          <div className="flex flex-col items-center gap-0.5" aria-hidden="true">
            <div className="w-10 h-2 border-t-2 border-white rounded-t-full" />
            <div className="w-6 h-2 border-t-2 border-white rounded-t-full" />
          </div>
          <div className="w-12 h-12 rounded-lg bg-[#14532D] border-2 border-[#FFD60A] flex items-center justify-center">
            <div className="w-6 h-6 rounded bg-[#111111]" />
          </div>
          <div className="w-[80%] h-4 rounded bg-white px-1.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#30B350]" />
            <span className="flex-1 h-1.5 rounded-full bg-[#DDDDDD]" />
          </div>
        </div>
      );
    case "container":
      return (
        <div className="w-full h-[112px] flex flex-col items-center justify-end gap-1.5 pb-1">
          <div className="w-8 h-6 rounded bg-[#BF5AF2] flex items-center justify-center gap-1">
            <span className="w-1 h-3 bg-white/50 rounded-full" />
            <span className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
          <div className="flex gap-1.5">
            <div className="w-8 h-6 rounded bg-[#5E5CE6]" />
            <div className="w-8 h-6 rounded bg-[#30D158]" />
          </div>
          <div className="flex gap-1.5">
            <div className="w-8 h-6 rounded bg-[#0A84FF]" />
            <div className="w-8 h-6 rounded bg-[#FF9F0A]" />
            <div className="w-8 h-6 rounded bg-[#FF375F]" />
          </div>
          <div className="w-[88%] h-1.5 rounded-full border-b-2 border-white" />
        </div>
      );
    case "cyber":
      return (
        <div className="w-full h-[112px] flex flex-col items-center justify-between py-1">
          <div className="w-14 h-16 rounded-t-lg rounded-b-2xl bg-white flex flex-col items-center justify-center gap-1 shadow-sm">
            <div className="w-5 h-3.5 rounded-t-full border-2 border-[#3A3A3C] border-b-0" />
            <div className="w-7 h-5 rounded bg-[#3A3A3C] flex items-center justify-center">
              <span className="w-1.5 h-2 rounded-full bg-white" />
            </div>
          </div>
          <div className="w-[74%] h-2 rounded-full bg-[#30D158]" />
        </div>
      );
    case "content":
      return (
        <div className="w-full h-[112px] flex items-center justify-center">
          <div className="w-[62%] h-full rounded-xl bg-[#111111] p-1.5">
            <div className="w-full h-full rounded-lg bg-[#F3E8FF] p-2 flex flex-col justify-between">
              <div className="w-full h-11 rounded bg-[#A945DD] flex items-center justify-center">
                <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[10px] border-l-white ml-0.5" />
              </div>
              <div className="flex items-end justify-between">
                <div className="space-y-1 flex-1 pr-2">
                  <div className="w-full h-1.5 rounded-full bg-[#111111]" />
                  <div className="w-2/3 h-1.5 rounded-full bg-[#999999]" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#FF375F]" />
                  <span className="w-2 h-2 rounded-full bg-[#0A84FF]" />
                  <span className="w-2 h-2 rounded-full bg-[#30D158]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export function Services() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative bg-[#F1F0EB] py-16 sm:py-24 overflow-hidden"
    >
      {/* Curved Windows XP Bliss green hill horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-32 sm:h-44 z-0 overflow-hidden [clip-path:ellipse(72%_100%_at_50%_100%)]"
      >
        <Image
          src="/images/bliss-hill.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 text-center">
        <div id="services-heading" className="flex justify-center">
          <SelectionTitle prefix="yang saya" highlighted="kerjakan" />
        </div>

        {/* Mobile & Tablet: clean responsive grid without horizontal overflow */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5 lg:hidden">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="flex flex-col items-center gap-2.5"
            >
              <div
                style={{ backgroundColor: service.color }}
                className="w-full max-w-[180px] rounded-2xl border-[3px] border-white p-3.5 shadow-[0_12px_24px_rgba(0,0,0,0.12)]"
              >
                <CardIllustration id={service.id} />
              </div>
              <span
                style={{
                  backgroundColor: service.pillBg,
                  color: service.pillText,
                }}
                className="inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold shadow-sm"
              >
                {service.title}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Desktop (lg+): Fanned cards matching Figma with WCAG AA pill contrast */}
        <div className="hidden lg:flex items-center justify-center mt-16 pb-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="relative flex flex-col items-center -mx-2.5 hover:z-30 transition-all duration-300 group"
            >
              {service.labelPosition === "top" && (
                <span
                  style={{
                    backgroundColor: service.pillBg,
                    color: service.pillText,
                  }}
                  className="mb-4 inline-flex items-center justify-center rounded-lg px-3.5 py-1.5 text-[15px] font-bold shadow-sm whitespace-nowrap"
                >
                  {service.title}
                </span>
              )}

              <div
                style={{
                  backgroundColor: service.color,
                  transform: `rotate(${service.rotation}deg)`,
                }}
                className="w-[172px] rounded-2xl border-[3.6px] border-white p-3.5 shadow-[0_14px_28px_rgba(0,0,0,0.14)] transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-105"
              >
                <CardIllustration id={service.id} />
              </div>

              {service.labelPosition === "bottom" && (
                <span
                  style={{
                    backgroundColor: service.pillBg,
                    color: service.pillText,
                  }}
                  className="mt-4 inline-flex items-center justify-center rounded-lg px-3.5 py-1.5 text-[15px] font-bold shadow-sm whitespace-nowrap"
                >
                  {service.title}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
