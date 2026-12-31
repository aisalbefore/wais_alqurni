import React from "react";
import Image from "next/image";
import { Mail, MessageCircle, Linkedin, Github } from "lucide-react";
import { CONTACT_LINKS, NAV_LINKS, type ContactLink } from "@/data/portfolio";
import { SelectionTitle } from "./SelectionTitle";

function ContactIcon({ icon }: { icon: ContactLink["icon"] }) {
  const cls = "w-5 h-5 shrink-0";
  switch (icon) {
    case "mail":
      return <Mail className={cls} aria-hidden="true" />;
    case "whatsapp":
      return <MessageCircle className={cls} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin className={cls} aria-hidden="true" />;
    case "github":
      return <Github className={cls} aria-hidden="true" />;
  }
}

function SemarangSkyline() {
  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden pointer-events-none select-none mt-10 sm:mt-14"
    >
      <Image
        src="/images/semarang-skyline.jpg"
        alt=""
        width={1440}
        height={617}
        className="w-full h-auto mix-blend-multiply"
        sizes="(max-width: 1440px) 100vw, 1440px"
      />
    </div>
  );
}

export function ContactFooter() {
  return (
    <div className="bg-[#EDEAE2] text-ink">
      {/* Kontak Section */}
      <section id="kontak" className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <SelectionTitle prefix="mari" highlighted="terhubung" />

          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#59595E] leading-relaxed">
            Saya terbuka untuk kesempatan magang, kolaborasi, dan diskusi
            seputar pengembangan perangkat lunak dan teknologi. Jangan ragu
            untuk menghubungi saya. Mari belajar, bertumbuh, dan menciptakan
            sesuatu bersama! Kendal, Jawa Tengah, Indonesia.
          </p>

          <ul className="mt-8 flex flex-col items-start gap-4">
            {CONTACT_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-3 rounded-[24px] rounded-br-[4px] bg-[#0A6CDC] hover:bg-accent-hover text-white font-normal text-base sm:text-2xl px-5 py-3 min-h-[48px] shadow-sm transition-transform hover:translate-x-1"
                >
                  <ContactIcon icon={link.icon} />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="pt-4">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="h-px w-full bg-[#D1CFC7]" />

          <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* Brand & Copyright */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center justify-center w-[104px] h-[46px] border border-[#BEBEBE]">
                  <span className="text-[18px] font-extrabold text-[#1E1E20] tracking-tight">
                    WAIS
                  </span>
                </div>
              </div>

              <p className="text-base text-[#59595E] max-w-[200px] leading-snug">
                &copy; 2026 Wais Alqurni. All rights reserved.
              </p>
            </div>

            {/* Navigasi */}
            <div className="lg:col-span-3">
              <h2 className="text-xl font-normal text-[#59595E]">Navigasi</h2>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="inline-flex items-center min-h-[44px] sm:min-h-0 text-base text-[#1E1E20] hover:text-[#0A6CDC] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kontak Links */}
            <div className="lg:col-span-3">
              <h2 className="text-xl font-normal text-[#59595E]">Kontak</h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href="https://linkedin.com/in/waisalqurni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-base text-[#1E1E20] hover:text-[#0A6CDC] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/aisalbefore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-base text-[#1E1E20] hover:text-[#0A6CDC] transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://tiktok.com/@itsmeaisal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-base text-[#1E1E20] hover:text-[#0A6CDC] transition-colors"
                  >
                    TikTok (@itsmeaisal)
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/6283842566225"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-base text-[#1E1E20] hover:text-[#0A6CDC] transition-colors"
                  >
                    Chat WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:waisofficial60@gmail.com"
                    className="inline-flex items-center min-h-[44px] sm:min-h-0 text-base text-[#1E1E20] hover:text-[#0A6CDC] transition-colors break-all"
                  >
                    waisofficial60@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <SemarangSkyline />
      </footer>
    </div>
  );
}
