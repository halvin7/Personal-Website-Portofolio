import { motion } from "motion/react";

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
        <img
          src={cert.logo}
          alt={cert.org}
          className="w-9 h-9 object-contain"
        />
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

export default CertificationCard;
