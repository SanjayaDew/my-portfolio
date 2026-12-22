import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home" className="min-h-screen">
        <Hero />
        <About />
        <Projects />
      </main>
    </>
  );
}
