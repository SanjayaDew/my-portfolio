import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home" className="min-h-screen">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
      </main>
    </>
  );
}
