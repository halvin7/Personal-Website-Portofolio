import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Briefcase,
  MapPin,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import SectionHeader from "@components/SectionHeader";
import { experiences } from "../data";

export default function Experience() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  const goTo = (index) => {
    setDir(index > active ? 1 : -1);
    setActive(index);
  };

  const prev = () => {
    goTo(active > 0 ? active - 1 : experiences.length - 1);
  };

  const next = () => {
    goTo(active < experiences.length - 1 ? active + 1 : 0);
  };

  const exp = experiences[active];

  const variants = {
    enter: (d) => ({
      opacity: 0,
      x: d > 0 ? 60 : -60,
    }),

    center: {
      opacity: 1,
      x: 0,
    },

    exit: (d) => ({
      opacity: 0,
      x: d > 0 ? -60 : 60,
    }),
  };

  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* ==============================
            HEADER
        ============================== */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="flex items-start justify-between flex-wrap gap-4 mb-12"
        >
          <SectionHeader
            icon={<Briefcase size={22} />}
            title="Work Experience"
          />

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="w-9 h-9 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </motion.button>

            <span className="font-mono text-xs text-muted w-12 text-center">
              {active + 1} / {experiences.length}
            </span>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="w-9 h-9 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </motion.div>

        {/* ==============================
            EXPERIENCE SELECTOR
        ============================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
          className="grid md:grid-cols-3 gap-4 mb-8"
        >
          {experiences.map((e, i) => (
            <motion.button
              key={e.company}
              onClick={() => goTo(i)}
              whileHover={{
                y: -4,
                scale: 1.01,
              }}
              whileTap={{
                scale: 0.98,
              }}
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

                <div className="min-w-0">
                  <p
                    className={`font-display font-semibold text-sm truncate ${
                      active === i ? "text-text" : "text-text/70"
                    }`}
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
            </motion.button>
          ))}
        </motion.div>

        {/* ==============================
            DETAIL PANEL
        ============================== */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden"
            >
              {/* Accent bar */}
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 0.15,
                }}
                style={{ originY: 0 }}
                className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent/10 rounded-l-2xl"
              />

              <div className="flex flex-col md:flex-row gap-6">
                {/* Company Logo */}
                <motion.img
                  src={exp.logo}
                  alt={exp.company}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.1,
                  }}
                  className="w-12 h-12 object-contain rounded-md bg-white"
                />

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <motion.h3
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.15,
                        }}
                        className="font-display font-bold text-xl text-text"
                      >
                        {exp.role}
                      </motion.h3>

                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.2,
                        }}
                        className="font-medium text-sm mt-0.5"
                        style={{ color: exp.companyColor }}
                      >
                        {exp.company}
                      </motion.p>
                    </div>
                  </div>

                  {/* Period + Location */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 0.4,
                      delay: 0.25,
                    }}
                    className="flex flex-wrap gap-3 text-xs text-muted font-body"
                  >
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      {exp.period}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </motion.div>

                  {/* Bullet Points */}
                  <div className="mt-5 space-y-3">
                    {exp.bullets.map((b, i) => (
                      <motion.div
                        key={i}
                        initial={{
                          opacity: 0,
                          x: 20,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: 0.4,
                          delay: 0.3 + i * 0.08,
                        }}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-accent mt-0.5 shrink-0"
                        />

                        <p className="text-text/70 text-sm font-body leading-relaxed">
                          {b}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* RIGHT IMAGE */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: 30,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2,
                  }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent rounded-2xl blur-xl opacity-60 group-hover:opacity-80 transition" />

                  <motion.img
                    src={exp.img}
                    alt="Work Illustration"
                    whileHover={{
                      scale: 1.03,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                    className="relative w-full h-[260px] md:h-[320px] object-cover rounded-2xl border border-border shadow-lg"
                  />
                </motion.div>
              </div>

              {/* Background glow */}
              <div
                className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10 blur-2xl rounded-full"
                style={{
                  backgroundColor: exp.companyColor,
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ==============================
            DOT INDICATORS
        ============================== */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: 0.4,
          }}
          className="flex justify-center gap-2 mt-6"
        >
          {experiences.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => goTo(i)}
              whileHover={{ scale: 1.2 }}
              className={`rounded-full transition-all duration-300 ${
                active === i
                  ? "w-6 h-2 bg-accent"
                  : "w-2 h-2 bg-subtle hover:bg-muted"
              }`}
              aria-label={`Go to experience ${i + 1}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
