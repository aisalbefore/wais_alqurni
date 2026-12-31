"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
  ImageIcon,
} from "lucide-react";
import { GALLERY_DATA, type GalleryItem } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";

function getContinuousArcStyle(d: number) {
  const abs = Math.abs(d);
  const sign = d < 0 ? -1 : 1;

  const translateX = d * 184 + sign * abs * abs * 6;
  const translateZ = abs * abs * 10;
  const rotateY = -d * 11.5;
  const width = 170 + abs * 14;
  const height = 194 + abs * abs * 11;
  const radius = 16 + abs * 2;
  const opacity = abs > 3.1 ? Math.max(0, 1 - (abs - 3.1) / 0.4) : 1;
  const zIndex = Math.round(10 - abs);

  return {
    width,
    height,
    translateX,
    translateZ,
    rotateY,
    radius,
    opacity,
    zIndex,
  };
}

function getSignedFractionalOffset(
  index: number,
  phase: number,
  total: number
): number {
  let d = (index - phase) % total;
  if (d < 0) d += total;
  if (d >= total / 2) d -= total;
  return d;
}

function GalleryCardVisual({
  item,
  isCenter,
}: {
  item: GalleryItem;
  isCenter?: boolean;
}) {
  if (item.imageSrc) {
    return (
      <Image
        src={item.imageSrc}
        alt={item.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 72vw, 240px"
      />
    );
  }

  return (
    <div
      className="absolute inset-0 flex flex-col justify-between p-4 text-white select-none"
      style={{
        background: `linear-gradient(155deg, ${item.accentColor} 0%, #111827 100%)`,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium tracking-wide">
          {item.year}
        </span>
        <ImageIcon className="w-4 h-4 text-white/60" aria-hidden="true" />
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-wider text-white/75 font-medium">
          {item.category}
        </p>
        <p
          className={`mt-1 font-semibold leading-snug ${
            isCenter ? "text-sm" : "text-[13px]"
          }`}
        >
          {item.title}
        </p>
      </div>
    </div>
  );
}

export function Gallery() {
  const total = GALLERY_DATA.length;
  const [phase, setPhase] = useState(3);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHoveringTrack, setIsHoveringTrack] = useState(false);
  const [isMobileTouching, setIsMobileTouching] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const phaseRef = useRef(3);
  const targetPhaseRef = useRef<number | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const wrapPhase = useCallback(
    (val: number) => ((val % total) + total) % total,
    [total]
  );

  const scrollMobileTo = useCallback(
    (idx: number) => {
      const wrapped = wrapPhase(idx);
      setMobileIndex(wrapped);
      const track = mobileTrackRef.current;
      if (!track) return;
      const card = track.children[wrapped] as HTMLElement | undefined;
      if (!card) return;
      const left = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    },
    [wrapPhase]
  );

  const handlePrev = useCallback(() => {
    const base = targetPhaseRef.current ?? phaseRef.current;
    targetPhaseRef.current = Math.round(base) - 1;
    scrollMobileTo(mobileIndex - 1);
  }, [mobileIndex, scrollMobileTo]);

  const handleNext = useCallback(() => {
    const base = targetPhaseRef.current ?? phaseRef.current;
    targetPhaseRef.current = Math.round(base) + 1;
    scrollMobileTo(mobileIndex + 1);
  }, [mobileIndex, scrollMobileTo]);

  // Desktop/tablet 60fps continuous 3D arc animation
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (targetPhaseRef.current !== null) {
        const diff = targetPhaseRef.current - phaseRef.current;
        if (Math.abs(diff) < 0.01) {
          phaseRef.current = wrapPhase(targetPhaseRef.current);
          targetPhaseRef.current = null;
        } else {
          phaseRef.current += diff * Math.min(1, dt * 8);
        }
        setPhase(wrapPhase(phaseRef.current));
      } else if (isPlaying && !isHoveringTrack && lightboxItem === null) {
        phaseRef.current = wrapPhase(phaseRef.current + dt * 0.45);
        setPhase(phaseRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, isHoveringTrack, lightboxItem, wrapPhase]);

  // Mobile portrait auto-advance when playing & not interacting
  useEffect(() => {
    if (!isPlaying || isMobileTouching || lightboxItem !== null) return;
    if (typeof window !== "undefined" && window.innerWidth >= 768) return;

    const timer = window.setInterval(() => {
      setMobileIndex((prev) => {
        const next = wrapPhase(prev + 1);
        const track = mobileTrackRef.current;
        const card = track?.children[next] as HTMLElement | undefined;
        if (track && card) {
          const left =
            card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
          track.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
        }
        return next;
      });
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isPlaying, isMobileTouching, lightboxItem, wrapPhase]);

  const handleMobileScroll = useCallback(() => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < track.children.length; i++) {
      const child = track.children[i] as HTMLElement;
      const childCenter = child.offsetLeft + child.clientWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }
    setMobileIndex(closestIdx);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const activeIndex = wrapPhase(Math.round(phase));
  const currentDesktopItem = GALLERY_DATA[activeIndex];
  const currentMobileItem = GALLERY_DATA[mobileIndex] ?? GALLERY_DATA[0];

  return (
    <section
      id="galeri"
      className="relative bg-white border-y border-black/6 py-14 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 sm:gap-6">
          <div className="min-w-0">
            <SelectionTitle
              prefix="galeri"
              highlighted="kegiatan"
              pillClassName="px-5 py-3 sm:px-7 sm:py-4"
            />
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-ink-muted max-w-md leading-relaxed">
              Di balik layar — dokumentasi kegiatan, pengalaman, dan proses belajar saya di bidang teknologi.
            </p>
          </div>

          {/* Navigation & Play/Pause controls */}
          <div className="flex items-center gap-2.5 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={
                isPlaying ? "Jeda putaran galeri" : "Putar galeri"
              }
              aria-pressed={!isPlaying}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/10 text-ink shadow-xs hover:bg-ink hover:text-white transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Geser ke kiri"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/10 text-ink shadow-xs hover:bg-ink hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Geser ke kanan"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white border border-black/10 text-ink shadow-xs hover:bg-ink hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet: Continuously Running Concave 3D Perspective Arc */}
      <div
        className="hidden md:block relative mt-10 sm:mt-12"
        onMouseEnter={() => setIsHoveringTrack(true)}
        onMouseLeave={() => setIsHoveringTrack(false)}
      >
        {/* Soft edge fades blending outer cards into bg-white */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 lg:w-28 z-20 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 lg:w-28 z-20 bg-gradient-to-l from-white to-transparent"
        />

        <div
          className="relative h-[328px] w-full flex items-center justify-center"
          style={{
            perspective: "1100px",
            perspectiveOrigin: "50% 50%",
            transformStyle: "preserve-3d",
          }}
        >
          {GALLERY_DATA.map((item, idx) => {
            const offset = getSignedFractionalOffset(idx, phase, total);
            const slot = getContinuousArcStyle(offset);
            const isCenter = Math.abs(offset) < 0.45;
            const hideOnTablet = Math.abs(offset) > 2.4;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Buka detail ${item.title}`}
                className={`group absolute overflow-hidden shadow-[0_14px_34px_rgba(0,0,0,0.14)] focus-visible:outline-2 focus-visible:outline-accent will-change-transform ${
                  hideOnTablet ? "hidden lg:block" : "block"
                } ${isCenter ? "ring-2 ring-ink/15" : "hover:brightness-105"}`}
                style={{
                  width: `${slot.width}px`,
                  height: `${slot.height}px`,
                  borderRadius: `${slot.radius}px`,
                  opacity: slot.opacity,
                  zIndex: slot.zIndex,
                  transform: `translateX(${slot.translateX}px) translateZ(${slot.translateZ}px) rotateY(${slot.rotateY}deg)`,
                  pointerEvents: slot.opacity < 0.15 ? "none" : "auto",
                }}
              >
                <GalleryCardVisual item={item} isCenter={isCenter} />
              </button>
            );
          })}
        </div>

        {/* Active item caption below the arc */}
        <div className="mt-4 text-center px-4 max-w-md mx-auto">
          <p className="text-sm font-semibold text-ink">
            {currentDesktopItem.title}
          </p>
          <p className="text-xs text-ink-muted mt-1 leading-relaxed">
            {currentDesktopItem.caption}
          </p>
        </div>
      </div>

      {/* Mobile & Portrait: Contained Snap Carousel with Active Caption */}
      <div className="md:hidden mt-7 w-full max-w-full">
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          onTouchStart={() => setIsMobileTouching(true)}
          onTouchEnd={() => setIsMobileTouching(false)}
          onTouchCancel={() => setIsMobileTouching(false)}
          className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory px-[14vw] pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {GALLERY_DATA.map((item, idx) => {
            const isActive = idx === mobileIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative w-[72vw] max-w-[248px] h-[272px] shrink-0 snap-center rounded-[20px] overflow-hidden text-left transition-all duration-300 ${
                  isActive
                    ? "scale-100 shadow-[0_14px_30px_rgba(0,0,0,0.16)] ring-2 ring-ink/15"
                    : "scale-[0.94] opacity-80 shadow-[0_8px_20px_rgba(0,0,0,0.1)]"
                }`}
              >
                <GalleryCardVisual item={item} isCenter={isActive} />
              </button>
            );
          })}
        </div>

        {/* Mobile active caption & progress dots */}
        <div className="mt-2 px-4 text-center">
          <p className="text-sm font-semibold text-ink">
            {currentMobileItem.title}
          </p>
          <p className="text-xs text-ink-muted mt-1 leading-relaxed max-w-xs mx-auto">
            {currentMobileItem.caption}
          </p>
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {GALLERY_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollMobileTo(idx)}
                aria-label={`Pilih ${item.title}`}
                className="p-1.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === mobileIndex
                      ? "w-5 bg-ink"
                      : "w-1.5 bg-ink/25"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-[24px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Tutup galeri"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative w-full aspect-[4/3]">
              <GalleryCardVisual item={lightboxItem} isCenter />
            </div>

            <div className="p-5 sm:p-6">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                {lightboxItem.category} &bull; {lightboxItem.year}
              </p>
              <h3
                id="gallery-lightbox-title"
                className="mt-1 text-lg font-bold text-ink"
              >
                {lightboxItem.title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                {lightboxItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
