import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import Certifications from './sections/Certifications'
import TechStack from './sections/TechStack'
import Contact from './sections/Contact'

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
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
