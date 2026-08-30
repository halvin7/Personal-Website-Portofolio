import Navbar from "@components/Navbar";
import Footer from "@components/Footer";
import Hero from "@pages/Hero/Hero";
import About from "@pages/About/About";
import Education from "@pages/Education/Education";
import Experience from "@pages/Experience/Experience";
import Projects from "@pages/Projects/Projects";
import Certifications from "@pages/Certifications/Certifications";
import Contact from "@pages/Contact/Contact";

export default function App() {
  return (
    <div className="noise-overlay bg-bg min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
