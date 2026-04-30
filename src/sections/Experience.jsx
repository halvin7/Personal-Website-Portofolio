import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Briefcase,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { experiences } from "../data";

export default function Experience() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const goTo = (index) => {
    setDir(index > active ? 1 : -1);
    setActive(index);
  };

  const prev = () => goTo(active > 0 ? active - 1 : experiences.length - 1);
  const next = () => goTo(active < experiences.length - 1 ? active + 1 : 0);

  const exp = experiences[active];

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  };

  return (
    <section id="experience" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
            <SectionHeader
              icon={<Briefcase size={22} />}
              title="Work Experience"
            />
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-xs text-muted w-12 text-center">
                {active + 1} / {experiences.length}
              </span>
              <button
                onClick={next}
                className="w-9 h-9 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {experiences.map((e, i) => (
            <FadeIn key={e.id} delay={i * 0.08}>
              <button
                onClick={() => goTo(i)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                  active === i
                    ? "bg-accent-muted border-accent/40 text-text"
                    : "bg-card border-border text-muted hover:border-subtle"
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={e.logo}
                    alt={e.company}
                    className="w-12 h-12 object-contain rounded-md"
                  />
                  {/* <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: e.logoBg }}
                  >
                    {e.logo}
                  </div> */}
                  <div className="min-w-0">
                    <p
                      className={`font-display font-semibold text-sm truncate ${active === i ? "text-text" : "text-text/70"}`}
                    >
                      {e.role}
                    </p>
                    <p
                      className="text-xs truncate"
                      style={{ color: e.companyColor }}
                    >
                      {e.company}
                    </p>
                  </div>
                </div>
              </button>
            </FadeIn>
          ))}
        </div>

        {/* Detail panel */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent/10 rounded-l-2xl" />

              <div className="flex flex-col md:flex-row gap-6">
                <img
                  src={exp.logo}
                  alt={exp.company}
                  className="w-12 h-12 object-contain rounded-md bg-white"
                />
                {/* Logo */}
                {/* <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold shrink-0"
                  style={{ backgroundColor: exp.logoBg }}
                >
                  {exp.logo}
                </div> */}

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <h3 className="font-display font-bold text-xl text-text">
                        {exp.role}
                      </h3>
                      <p
                        className="font-medium text-sm mt-0.5"
                        style={{ color: exp.companyColor }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-muted font-body">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={12} /> {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={12} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {exp.bullets.map((b, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <CheckCircle2
                          size={15}
                          className="text-accent mt-0.5 shrink-0"
                        />
                        <p className="text-text/70 text-sm font-body leading-relaxed">
                          {b}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-6 -right-6 w-32 h-32 opacity-5 blur-2xl rounded-full pointer-events-none"
                style={{ backgroundColor: exp.companyColor }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {experiences.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${
                active === i
                  ? "w-6 h-2 bg-accent"
                  : "w-2 h-2 bg-subtle hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
