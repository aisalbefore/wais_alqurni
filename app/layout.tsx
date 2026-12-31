import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wais Alqurni | Fullstack Developer & UI/UX Designer",
  description:
    "Portofolio Wais Alqurni, mahasiswa D3 Teknik Informatika Politeknik Negeri Semarang. Mengembangkan aplikasi web fullstack, desain UI/UX, IoT, dan infrastruktur kontainer.",
  keywords: [
    "Wais Alqurni",
    "Fullstack Developer",
    "UI/UX Designer",
    "Next.js",
    "Laravel",
    "Polines",
    "Portofolio",
  ],
  authors: [{ name: "Wais Alqurni" }],
  openGraph: {
    title: "Wais Alqurni | Fullstack Developer & UI/UX Designer",
    description:
      "Portofolio web fullstack, UI/UX design, proyek IoT, dan pengalaman magang IT Wais Alqurni.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${anton.variable}`}
    >
      <body className="font-sans antialiased bg-[#E5E5E5] text-ink selection:bg-selection-bg selection:text-ink overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
