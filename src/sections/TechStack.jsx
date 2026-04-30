import { motion } from "motion/react";
import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { Code2 } from "lucide-react";
import { techStack } from "../data";

/* Simple Icons CDN — svg via unpkg */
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

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionHeader icon={<Code2 size={22} />} title="Tech Stack" />
        </FadeIn>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.7, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.04,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, scale: 1.08 }}
              className="group flex flex-col items-center gap-3 p-4 bg-card border border-border hover:border-current rounded-2xl cursor-default transition-colors"
              style={{ "--tw-border-opacity": 1 }}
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
      </div>
    </section>
  );
}
