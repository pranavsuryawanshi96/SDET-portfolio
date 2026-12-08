import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import QALab from "@/components/QALab";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import CursorGlow from "@/components/ui/CursorGlow";

export default function Home() {
  return (
    <div className="grid-bg relative min-h-dvh overflow-x-clip">
      {/* top glow arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -top-64 h-[420px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(236,72,153,0.55), rgba(249,115,22,0.25) 45%, transparent 70%)",
        }}
      />
      <CursorGlow />
      <Navbar />
      <main className="relative mx-auto flex max-w-[1240px] flex-col gap-24 px-5 sm:px-8 md:gap-32">
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <QALab />
        <Education />
        <Contact />
      </main>
    </div>
  );
}
