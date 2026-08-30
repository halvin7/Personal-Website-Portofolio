import { motion } from "motion/react";
import SectionHeader from "@components/SectionHeader";
import { User } from "lucide-react";

import BioCard from "./components/BioCard";
import NameTagCard from "./components/Nametagcard";
import TechStack from "./components/TechStack";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionHeader icon={<User size={22} />} title="About Me" />
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-12 items-start">
          {/* Left */}
          <BioCard />

          {/* Center */}
          <div className="flex items-center justify-center py-4">
            <NameTagCard />
          </div>

          {/* Right */}
          <TechStack />
        </div>
      </div>
    </section>
  );
}
