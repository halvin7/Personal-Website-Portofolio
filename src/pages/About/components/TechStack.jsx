import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import { techStack } from "../../../data";
import TechIcon from "./TechIcon";

function TechStack() {
  return (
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
            viewport={{ once: true }}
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
              <TechIcon icon={tech.icon} color={tech.color} name={tech.name} />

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
  );
}

export default TechStack;
