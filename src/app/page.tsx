import {
  Aurora, BackToTop, CursorGlow, Loader, ParticleField, ScrollProgress,
} from "@/components/Chrome";
import { Navbar } from "@/components/Navbar";
import { Enhance } from "@/components/Enhance";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Stats, Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Framework, QALifecycle } from "@/components/sections/Flow";
import { Achievements, Certifications } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <CursorGlow />
      <ParticleField />
      <Aurora />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Stats />
        <Experience />
        <Projects />
        <Skills />
        <Framework />
        <QALifecycle />
        <Achievements />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <Enhance />
    </>
  );
}
