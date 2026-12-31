import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { TechMarquee } from "@/components/TechMarquee";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
// import { Gallery } from "@/components/Gallery";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full max-w-[1440px] mx-auto bg-cream shadow-[0_0_50px_rgba(0,0,0,0.08)] overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <TechMarquee />
        <Skills />
        <Projects />
        <Experience />
        {/* <Gallery /> */}
      </main>
      <ContactFooter />
    </div>
  );
}
