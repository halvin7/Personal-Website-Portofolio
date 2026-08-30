import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Layers } from "lucide-react";

import SectionHeader from "@components/SectionHeader";
import { projects } from "../../data";

import ProjectCard from "./components/ProjectCard";
import ProjectNavigation from "./components/ProjectNavigation";
import ProjectIndicator from "./components/ProjectIndicator";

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
        {/* Header */}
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

          <ProjectNavigation
            start={start}
            visible={VISIBLE}
            total={projects.length}
            canPrev={canPrev}
            canNext={canNext}
            onPrev={prev}
            onNext={next}
          />
        </motion.div>

        {/* Carousel */}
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

        {/* Indicators */}
        <ProjectIndicator
          start={start}
          total={projects.length}
          visible={VISIBLE}
          onChange={(index) => {
            setDir(index > start ? 1 : -1);
            setStart(index);
          }}
        />
      </motion.div>
    </section>
  );
}
