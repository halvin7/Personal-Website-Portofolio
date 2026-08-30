import { motion } from "motion/react";
import profilePhoto from "@assets/photo/foto.jpg";

function NameTagCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -6,
        rotateY: 3,
        rotateX: 3,
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="relative w-full max-w-xs mx-auto"
    >
      {/* Card body */}
      <div className="relative bg-gradient-to-br from-card via-surface to-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        {/* Top accent strip */}
        <div className="h-2 w-full bg-gradient-to-r from-accent via-red-400 to-accent" />

        {/* Header brand */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            ID Cards
          </span>

          <span className="font-mono text-[10px] text-subtle">#SWE-2025</span>
        </div>

        {/* Photo area */}
        <div className="flex justify-center py-5">
          <div className="relative">
            {/* Photo frame */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(230,51,41,0)",
                  "0 0 0 8px rgba(230,51,41,0.12)",
                  "0 0 0 0 rgba(230,51,41,0)",
                ],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-accent/30 bg-surface relative"
            >
              <img
                src={profilePhoto}
                alt="Halvin Wijaya Sutanto"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </motion.div>

            {/* Online dot */}
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
              className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-card"
            />
          </div>
        </div>

        {/* Info */}
        <div className="text-center px-5 pb-2">
          <h3 className="font-display font-bold text-lg text-text leading-tight">
            Halvin Wijaya Sutanto
          </h3>

          <p className="text-accent text-xs font-mono mt-1">
            Software Engineer
          </p>

          <p className="text-muted text-xs font-body mt-0.5">
            Jakarta, Indonesia 🇮🇩
          </p>
        </div>

        {/* Divider */}
        <div className="mx-5 my-3 h-px bg-border" />

        {/* Skill chips */}
        <div className="flex flex-wrap justify-center gap-1.5 px-5 pb-5">
          {[".NET", "React", "Java", "TypeScript", "Full-Stack"].map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 bg-accent-muted border border-accent/20 rounded-full text-[10px] font-mono text-accent"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Scanline effect */}
        <motion.div
          animate={{ y: ["-100%", "200%"] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 2,
          }}
          className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none"
        />

        {/* Corner glow */}
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent opacity-10 blur-2xl rounded-full pointer-events-none" />
      </div>

      {/* Shadow reflection */}
      <div className="absolute -bottom-3 left-4 right-4 h-8 bg-accent/10 blur-xl rounded-full" />
    </motion.div>
  );
}

export default NameTagCard;
