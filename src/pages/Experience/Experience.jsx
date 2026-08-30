import { useState } from "react";
import { motion } from "motion/react";
import { Briefcase } from "lucide-react";

import SectionHeader from "@components/SectionHeader";
import { experiences } from "../../data";

import ExperienceSelector from "./components/ExperienceSelector";
import ExperienceDetail from "./components/ExperienceDetail";
import ExperienceNavigation from "./components/ExperienceNavigation";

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

  return (
    <section id="experience" className="scroll-mt-24 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.15,
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="max-w-7xl mx-auto px-6"
      >
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4 mb-12">
          <SectionHeader
            icon={<Briefcase size={22} />}
            title="Work Experience"
          />

          <ExperienceNavigation
            active={active}
            total={experiences.length}
            prev={prev}
            next={next}
          />
        </div>

        {/* Company selector */}
        <ExperienceSelector
          experiences={experiences}
          active={active}
          goTo={goTo}
        />

        {/* Detail */}
        <ExperienceDetail exp={exp} active={active} dir={dir} />

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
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
        </div>
      </motion.div>
    </section>
  );
}
