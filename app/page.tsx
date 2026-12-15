import Hero from './components/sections/Hero';
import Skills from './components/sections/Skills';
import About from './components/sections/About';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Certificates from './components/sections/Certificates';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';

export default function Home() {
  return (
    <main className="bg-[var(--background)] text-[var(--foreground)] overflow-x-hidden">
      <Hero />
      <Skills />
      <About />
      <Projects />
      <Experience />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}
