import { motion, useAnimationFrame, useMotionValue } from "motion/react";
import { Award } from "lucide-react";
import { useState } from "react";
import SectionHeader from "@components/SectionHeader";
import { certifications } from "../data";

export default function Certifications() {
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);

  const CARD_WIDTH = 320;
  const GAP = 20;
  const ITEM_WIDTH = CARD_WIDTH + GAP;

  const totalWidth = certifications.length * ITEM_WIDTH;

  useAnimationFrame((_, delta) => {
    if (isPaused || certifications.length === 0) return;

    const speed = 0.04;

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

/* =================================
   CERTIFICATION CARD
================================= */

function CertificationCard({ cert }) {
  return (
    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        group
        shrink-0
        w-[280px]
        sm:w-[320px]
        bg-card
        border
        border-border
        rounded-2xl
        p-6
        relative
        overflow-hidden
        card-hover
        cursor-pointer
      "
    >
      {/* Logo */}
      <div
        className="
          w-12
          h-12
          rounded-xl
          flex
          items-center
          justify-center
          font-mono
          font-bold
          text-xs
          mb-5
        "
        style={{
          backgroundColor: cert.bg,
          color: cert.color,
          border: `1px solid ${cert.color}33`,
        }}
      >
        {cert.logo}
      </div>

      {/* Name */}
      <p className="font-display font-semibold text-text text-sm leading-snug mb-2">
        {cert.name}
      </p>

      {/* Organization */}
      <p className="text-muted text-xs font-body mb-3">{cert.org}</p>

      {/* Year */}
      <span
        className="
          inline-block
          px-2
          py-0.5
          rounded-full
          text-xs
          font-mono
        "
        style={{
          backgroundColor: `${cert.color}15`,
          color: cert.color,
          border: `1px solid ${cert.color}30`,
        }}
      >
        {cert.year}
      </span>

      {/* Glow */}
      <div
        className="
          absolute
          -bottom-4
          -right-4
          w-24
          h-24
          opacity-10
          blur-2xl
          rounded-full
          pointer-events-none
          group-hover:opacity-20
          transition-opacity
        "
        style={{
          backgroundColor: cert.color,
        }}
      />
    </motion.div>
  );
}
