"use client";

import React, { useState } from "react";
import { Pause, Play } from "lucide-react";
import { MARQUEE_TECHS } from "@/data/portfolio";

function TechLogo({ code }: { code: string }) {
  switch (code) {
    case "Re":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" stroke="#087EA4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" stroke="#087EA4" strokeWidth="1.5" />
        </svg>
      );
    case "Ne":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#111111" />
          <path d="M8.5 16V8L16.5 18" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M15.5 8V13" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "La":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M4.5 6.5L8.5 4.5L12.5 6.5V12.5L16.5 10.5L20 12.2V16.5L12.5 20L4.5 16.5V6.5Z"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M4.5 6.5L8.5 8.5L12.5 6.5M8.5 8.5V14.5L12.5 16.5L16.5 14.5V10.5M12.5 16.5V20" stroke="#FF2D20" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case "Ta":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M6.5 10.5C7.5 7.5 9.5 6.5 12 7.5C14 8.3 15 9.5 17 8.5C16 11.5 14 12.5 11.5 11.5C9.5 10.7 8.5 9.5 6.5 10.5ZM4.5 15.5C5.5 12.5 7.5 11.5 10 12.5C12 13.3 13 14.5 15 13.5C14 16.5 12 17.5 9.5 16.5C7.5 15.7 6.5 14.5 4.5 15.5Z"
            fill="#0284C7"
          />
        </svg>
      );
    case "Po":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M16.5 10.5C16.5 7.2 14.3 5 11.5 5C8.5 5 6.5 7.2 6.5 10.5C6.5 13 7.8 14.8 9.2 15.5V18.5C9.2 19.3 9.9 20 10.7 20C11.5 20 12.1 19.3 12.1 18.5V15.8C12.7 15.9 13.3 15.8 13.9 15.6C14.3 17.1 15.2 18.3 16.5 18.3C17.6 18.3 18.2 17.5 18.2 16.6C18.2 15.7 17.4 15.2 16.8 15.2"
            stroke="#336791"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="9.5" r="0.9" fill="#336791" />
          <circle cx="13.5" cy="9.5" r="0.9" fill="#336791" />
        </svg>
      );
    case "My":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M4.5 15.5C6.2 10.5 9.8 7 14.8 7C16.8 7 18.4 7.7 19.5 8.8C18.2 9.1 17 9.8 16.2 10.8C17.3 11.3 18.3 12.2 18.8 13.5C17.3 13 15.8 13.1 14.5 13.8C13.3 14.5 12.5 15.8 12.2 17.3C10.8 15.4 8.2 14.8 4.5 15.5Z"
            fill="#00758F"
          />
          <path d="M5 17.5H19" stroke="#F29111" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "Pr":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M12.3 3.8L4.8 16.2C4.4 16.9 4.9 17.8 5.7 17.9L12.6 19.6C13.1 19.7 13.7 19.6 14.1 19.2L19 15.6C19.6 15.2 19.7 14.4 19.3 13.8L13.5 3.8C13.2 3.3 12.6 3.3 12.3 3.8Z"
            stroke="#1E293B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M12.9 4V19.5" stroke="#1E293B" strokeWidth="1.4" />
        </svg>
      );
    case "Do":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path
            d="M4 13.5H17.5C19 13.5 20.5 12.5 21 11C19.8 10.6 18.8 10.9 18.2 11.7C17.8 10.6 17 10 16 10V13.5"
            stroke="#2496ED"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M4 13.5C4 16.8 6.8 19 11 19C15.5 19 18.5 16.8 19.2 13.5H4Z"
            fill="#2496ED"
          />
          <rect x="6.5" y="10" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="10" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="12.7" y="10" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="7" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
          <rect x="12.7" y="7" width="2.4" height="2.4" rx="0.4" fill="#2496ED" />
        </svg>
      );
    case "Ku":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <polygon
            points="12,3.5 18.8,7.2 20.2,14.8 15.5,20.2 8.5,20.2 3.8,14.8 5.2,7.2"
            fill="#326CE5"
          />
          <circle cx="12" cy="12" r="2.6" stroke="#FFFFFF" strokeWidth="1.4" />
          <path
            d="M12 6.5V9.4M12 14.6V17.5M6.8 9.5L9.5 10.9M14.5 13.1L17.2 14.5M17.2 9.5L14.5 10.9M9.5 13.1L6.8 14.5"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Ja":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="#F7DF1E" />
          <path
            d="M10.8 13.2V16.2C10.8 17.3 10.1 18 9 18C8.3 18 7.8 17.7 7.5 17.2M13.5 16.9C13.9 17.6 14.6 18 15.6 18C16.7 18 17.5 17.4 17.5 16.5C17.5 15.5 16.8 15.1 15.7 14.8L15.1 14.6C14.3 14.4 13.9 14.1 13.9 13.5C13.9 12.9 14.4 12.5 15.2 12.5C15.9 12.5 16.5 12.8 16.8 13.3"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "PH":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.2"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            php
          </text>
        </svg>
      );
    case "Fi":
      return (
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" aria-hidden="true">
          <path d="M6.5 17.5L8.3 5.2C8.4 4.7 9.1 4.6 9.3 5L12.1 10.4L6.5 17.5Z" fill="#FFA000" />
          <path d="M6.5 17.5L15.8 8.3C16.2 7.9 16.8 8.1 16.9 8.7L18.2 17.5L12 20.5L6.5 17.5Z" fill="#FFCA28" />
        </svg>
      );
    default:
      return (
        <span className="font-mono text-xs font-bold text-[#1C1C1E]">
          {code}
        </span>
      );
  }
}

export function TechMarquee() {
  const [paused, setPaused] = useState(false);
  const items = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <div
      aria-label="Daftar teknologi yang digunakan"
      className="marquee-wrapper relative w-full bg-white border-y border-black/8 py-6 overflow-hidden"
    >
      <div className={`animate-marquee gap-12 px-6 ${paused ? "is-paused" : ""}`}>
        {items.map((tech, idx) => (
          <div
            key={`${tech.code}-${idx}`}
            aria-hidden={idx >= MARQUEE_TECHS.length}
            className="inline-flex items-center gap-3 shrink-0"
          >
            <span className="w-12 h-12 rounded-xl bg-[#F3F4F6] border border-black/8 inline-flex items-center justify-center p-1">
              <TechLogo code={tech.code} />
            </span>
            <span className="text-base sm:text-lg font-medium text-[#1C1C1E] whitespace-nowrap">
              {tech.name}
            </span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setPaused((prev) => !prev)}
        aria-label={paused ? "Jalankan animasi teknologi" : "Jeda animasi teknologi"}
        className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-black/10 text-ink-muted hover:text-ink shadow-sm absolute right-3 top-1/2 -translate-y-1/2 z-10"
      >
        {paused ? (
          <Play className="w-3.5 h-3.5" aria-hidden="true" />
        ) : (
          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
