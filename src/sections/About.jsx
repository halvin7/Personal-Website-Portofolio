import { motion } from "motion/react";
import SectionHeader from "@components/SectionHeader";
import { User, Target, Code2, Zap, Users, Brain } from "lucide-react";
import { techStack } from "../data";

const traits = [
  { icon: Target, label: "Problem Solver" },
  { icon: Code2, label: "Clean Code Advocate" },
  { icon: Zap, label: "Lifelong Learner" },
  { icon: Users, label: "Team Player" },
  { icon: Brain, label: "Analytical Thinker" },
  { icon: User, label: "Self-Driven" },
];

function TechIcon({ icon, color, name }) {
  const url = `https://cdn.simpleicons.org/${icon}`;

  return (
    <img
      src={url}
      alt={name}
      title={name}
      width={28}
      height={28}
      style={{ filter: `drop-shadow(0 0 6px ${color}55)` }}
      onError={(e) => {
        e.currentTarget.style.display = "none";
        e.currentTarget.nextSibling.style.display = "flex";
      }}
    />
  );
}

/* ── Animated Name-Tag / ID Card ── */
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
                src="/src/assets/photo/foto.JPG"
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

        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-12 items-start">
          {/* ── LEFT: Bio card ── */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-card border border-border rounded-2xl p-8 h-full space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-xl text-text mb-3">
                Who I Am
              </h3>

              <p className="text-text/75 font-body text-sm leading-relaxed mb-3">
                Dynamic IT professional with hands-on experience in full-stack
                development, application support, and business process
                optimization. I thrive on gathering requirements,
                troubleshooting complex systems, and collaborating with
                cross-functional teams.
              </p>

              <p className="text-muted font-body text-sm leading-relaxed">
                Proficient in full-stack development and .NET. Proven ability to
                analyze complex problems, document technical processes, and
                drive system enhancements that align with business goals.
              </p>
            </div>

            {/* Traits grid */}
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {traits.map(({ icon: Icon, label }, i) => (
                <motion.div
                  key={label}
                  initial={{
                    opacity: 0,
                    y: 15,
                    scale: 0.95,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: 0.2 + i * 0.08,
                    duration: 0.4,
                    ease: "easeOut",
                  }}
                  whileHover={{
                    y: -3,
                  }}
                  className="flex items-center gap-2.5 bg-surface border border-border rounded-xl px-3 py-2.5 group hover:border-accent/30 transition-colors"
                >
                  <Icon size={13} className="text-accent shrink-0" />

                  <span className="text-xs font-body text-text/65 group-hover:text-text/90 transition-colors">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── CENTER: Name-tag card ── */}
          <div className="flex items-center justify-center py-4">
            <NameTagCard />
          </div>

          {/* ── RIGHT: Tech Stack card ── */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-card border border-border rounded-2xl p-8 h-full space-y-6"
          >
            <p className="text-xs font-mono text-muted uppercase tracking-wider flex items-center gap-2">
              <Code2 size={13} className="text-accent" />
              Tech Stack
            </p>

            <div className="grid grid-cols-3 gap-3">
              {techStack.map((tech, i) => (
                <motion.div
                  key={tech.name}
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: i * 0.04,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.08,
                  }}
                  className="group relative flex flex-col items-center gap-2 p-3 bg-surface border border-border hover:border-current rounded-2xl cursor-default transition-colors"
                >
                  <div className="relative w-8 h-8 flex items-center justify-center">
                    <TechIcon
                      icon={tech.icon}
                      color={tech.color}
                      name={tech.name}
                    />

                    {/* Fallback initials */}
                    <div
                      className="w-8 h-8 rounded-lg items-center justify-center text-[10px] font-bold font-mono hidden"
                      style={{
                        backgroundColor: tech.color + "22",
                        color: tech.color,
                        border: `1px solid ${tech.color}44`,
                      }}
                    >
                      {tech.name.slice(0, 2).toUpperCase()}
                    </div>
                  </div>

                  <span className="text-[11px] font-body font-medium text-muted group-hover:text-text transition-colors text-center leading-tight">
                    {tech.name}
                  </span>

                  {/* Glow on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, ${tech.color}0a, transparent 70%)`,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
