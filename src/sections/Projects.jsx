import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import SectionHeader from "@components/SectionHeader";
import { projects } from "../data";

const VISIBLE = 3;

export default function Projects() {
  const [start, setStart] = useState(0);
  const [dir, setDir] = useState(1);

  const canPrev = start > 0;
  const canNext = start + VISIBLE < projects.length;

  const prev = () => {
    if (!canPrev) return;

    setDir(-1);
    setStart((s) => s - 1);
  };

  const next = () => {
    if (!canNext) return;

    setDir(1);
    setStart((s) => s + 1);
  };

  const visible = projects.slice(start, start + VISIBLE);

  return (
    <section id="projects" className="scroll-mt-24 py-24">
      {/* =========================================
          SECTION CONTAINER
      ========================================= */}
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
        {/* =========================================
            HEADER
        ========================================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="flex items-center justify-between flex-wrap gap-4 mb-12"
        >
          <SectionHeader icon={<Layers size={22} />} title="Projects" />

          {/* Navigation */}
          <div className="flex items-center gap-2">
            <motion.button
              onClick={prev}
              disabled={!canPrev}
              whileHover={canPrev ? { scale: 1.08 } : {}}
              whileTap={canPrev ? { scale: 0.95 } : {}}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                canPrev
                  ? "bg-card border-border hover:border-accent/40 hover:text-accent text-muted"
                  : "bg-card border-border/30 text-subtle cursor-not-allowed"
              }`}
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </motion.button>

            <span className="font-mono text-xs text-muted w-16 text-center">
              {start + 1}–{Math.min(start + VISIBLE, projects.length)} /{" "}
              {projects.length}
            </span>

            <motion.button
              onClick={next}
              disabled={!canNext}
              whileHover={canNext ? { scale: 1.08 } : {}}
              whileTap={canNext ? { scale: 0.95 } : {}}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                canNext
                  ? "bg-card border-border hover:border-accent/40 hover:text-accent text-muted"
                  : "bg-card border-border/30 text-subtle cursor-not-allowed"
              }`}
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </motion.div>

        {/* =========================================
            PROJECT CAROUSEL
        ========================================= */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={start}
              custom={dir}
              initial={{
                opacity: 0,
                x: dir > 0 ? 60 : -60,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: dir > 0 ? -60 : 60,
              }}
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid md:grid-cols-3 gap-6"
            >
              {visible.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  delay={i * 0.08}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* =========================================
            DOTS
        ========================================= */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: 0.4,
          }}
          className="flex justify-center gap-2 mt-8"
        >
          {Array.from({
            length: projects.length - VISIBLE + 1,
          }).map((_, i) => (
            <motion.button
              key={i}
              onClick={() => {
                setDir(i > start ? 1 : -1);
                setStart(i);
              }}
              whileHover={{
                scale: 1.2,
              }}
              className={`rounded-full transition-all duration-300 ${
                start === i
                  ? "w-6 h-2 bg-accent"
                  : "w-2 h-2 bg-subtle hover:bg-muted"
              }`}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ==================================================
   PROJECT CARD
================================================== */

function ProjectCard({ project, delay }) {
  const previewColors = ["#1a0d00", "#001a0d", "#0d0019", "#001a1a"];

  const i = project.id % previewColors.length;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        delay,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        transition: {
          duration: 0.25,
        },
      }}
      className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col"
    >
      {/* =========================================
          PREVIEW
      ========================================= */}
      <div
        className="h-44 relative overflow-hidden flex items-center justify-center"
        style={{
          background: `linear-gradient(
            135deg,
            ${previewColors[i]},
            #111
          )`,
        }}
      >
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 40%, rgba(230,51,41,0.3) 0%, transparent 60%)",
          }}
          whileHover={{
            scale: 1.2,
          }}
          transition={{
            duration: 0.5,
          }}
        />

        {/* Project name */}
        <motion.span
          className="font-display font-bold text-3xl text-text/10 select-none tracking-tight"
          whileHover={{
            scale: 1.05,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          {project.name}
        </motion.span>

        {/* Preview buttons */}
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="w-8 h-8 rounded-lg bg-bg/60 backdrop-blur-sm border border-border flex items-center justify-center hover:border-accent/40 hover:text-accent text-muted transition-colors"
            aria-label={`Open ${project.name} live demo`}
          >
            <ExternalLink size={13} />
          </motion.a>

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="w-8 h-8 rounded-lg bg-bg/60 backdrop-blur-sm border border-border flex items-center justify-center hover:border-accent/40 hover:text-accent text-muted transition-colors"
            aria-label={`Open ${project.name} GitHub`}
          >
            <FaGithub size={14} />
          </motion.a>
        </div>
      </div>

      {/* =========================================
          BODY
      ========================================= */}
      <div className="p-6 flex flex-col flex-1">
        <motion.h3
          className="font-display font-bold text-text text-lg mb-2"
          whileHover={{
            x: 3,
          }}
        >
          {project.name}
        </motion.h3>

        <p className="text-muted text-sm font-body leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: delay + 0.1 + i * 0.03,
                duration: 0.3,
              }}
              className="px-2 py-0.5 bg-surface border border-border rounded-md text-xs font-mono text-muted"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 3 }}
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover text-xs font-display font-medium transition-colors"
          >
            <ExternalLink size={12} />
            Live Demo
          </motion.a>

          <span className="text-border">|</span>

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 3 }}
            className="inline-flex items-center gap-1.5 text-muted hover:text-text text-xs font-display font-medium transition-colors"
          >
            <FaGithub size={12} />
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}
