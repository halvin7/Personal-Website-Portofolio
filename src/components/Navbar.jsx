import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { navLinks } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  // Detect navbar scroll state
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Detect active section while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      const hero = document.querySelector("#hero");

      if (!hero) return;

      const heroBottom = hero.offsetTop + hero.offsetHeight;

      // Tidak ada navbar item yang active
      if (scrollPosition < heroBottom - 150) {
        setActive("");
        return;
      }

      // FIND CURRENT SECTION
      let currentSection = "";

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (!section) return;

        const sectionTop = section.getBoundingClientRect().top + window.scrollY;

        // Navbar height + small offset
        if (scrollPosition >= sectionTop - 120) {
          currentSection = link.href;
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll);

    // Run once when page loads
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll
  const handleNavClick = (href) => {
    setActive(href);
    setMenuOpen(false);

    const section = document.querySelector(href);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // Update URL
      window.history.pushState(null, "", href);
    }
  };

  // Go to Hero
  const handleLogoClick = () => {
    setActive("");
    setMenuOpen(false);

    const hero = document.querySelector("#hero");

    if (hero) {
      hero.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // Remove hash from URL
      window.history.pushState(null, "", "/");
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2 group"
        >
          <img
            src="/src/assets/icon/icon2.png"
            alt="Logo"
            className="w-auto h-20 transition-transform duration-300 group-hover:scale-105"
          />

          <span className="font-display font-semibold text-muted tracking-tight transition-colors duration-200 group-hover:text-accent">
            Halvin Wijaya Sutanto
          </span>
        </button>

        {/* =====================================
            Desktop Navigation
        ===================================== */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = active === link.href;

            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`group relative flex items-center gap-2 px-3 py-1.5 text-sm font-body transition-colors duration-200 rounded-md ${
                  isActive ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {/* Animated active border */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-md border border-red-500"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}

                {/* Icon */}
                <Icon
                  size={15}
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive ? "text-red-500" : "group-hover:text-red-500"
                  }`}
                />

                {/* Label */}
                <span className="relative z-10">{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* =====================================
            CTA
        ===================================== */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleNavClick("#contact")}
            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white text-sm font-display font-medium rounded-md transition-colors glow-accent"
          >
            Download My CV
          </button>
        </div>

        {/* =====================================
            Mobile Menu Toggle
        ===================================== */}
        <button
          className="md:hidden text-muted hover:text-text transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* =======================================
          Mobile Menu
      ======================================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            className="md:hidden bg-surface border-t border-border overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = active === link.href;

                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={`flex items-center gap-3 py-2 px-3 rounded-md text-sm transition-colors text-left ${
                      isActive
                        ? "text-white bg-red-500/10"
                        : "text-muted hover:text-white"
                    }`}
                  >
                    <Icon
                      size={16}
                      className={isActive ? "text-red-500" : "text-muted"}
                    />

                    {link.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
