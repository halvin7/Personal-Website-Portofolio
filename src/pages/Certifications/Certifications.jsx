import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { Award } from "lucide-react";
import { useState } from "react";

import SectionHeader from "@components/SectionHeader";
import { certifications } from "../../data";
import CertificationCard from "./components/CertificationCard";

export default function Certifications() {
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);

  const CARD_WIDTH = 320;
  const GAP = 20;
  const ITEM_WIDTH = CARD_WIDTH + GAP;

  const totalWidth = certifications.length * ITEM_WIDTH;

  useAnimationFrame((_, delta) => {
    if (isPaused || certifications.length === 0) return;

    const speed = 0.1;

    let currentX = x.get();

    currentX -= speed * delta;

    if (Math.abs(currentX) >= totalWidth) {
      currentX += totalWidth;
    }

    x.set(currentX);
  });

  return (
    <section id="certifications" className="scroll-mt-24 py-24 overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionHeader icon={<Award size={22} />} title="Certifications" />
        </motion.div>
      </div>

      {/* Marquee */}
      <div
        className="relative mt-10 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div style={{ x }} className="flex w-max gap-5">
          {/* First set */}
          {certifications.map((cert, i) => (
            <CertificationCard key={`original-${cert.name}-${i}`} cert={cert} />
          ))}

          {/* Duplicate set */}
          {certifications.map((cert, i) => (
            <CertificationCard
              key={`duplicate-${cert.name}-${i}`}
              cert={cert}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
