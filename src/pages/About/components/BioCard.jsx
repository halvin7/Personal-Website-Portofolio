import { motion } from "motion/react";
import { Target, Code2, Zap, Users, Brain, User } from "lucide-react";

const traits = [
  { icon: Target, label: "Problem Solver" },
  { icon: Code2, label: "Clean Code Advocate" },
  { icon: Zap, label: "Lifelong Learner" },
  { icon: Users, label: "Team Player" },
  { icon: Brain, label: "Analytical Thinker" },
  { icon: User, label: "Self-Driven" },
];

function BioCard() {
  return (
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
          development, application support, and business process optimization. I
          thrive on gathering requirements, troubleshooting complex systems, and
          collaborating with cross-functional teams.
        </p>

        <p className="text-muted font-body text-sm leading-relaxed">
          Proficient in full-stack development and .NET. Proven ability to
          analyze complex problems, document technical processes, and drive
          system enhancements that align with business goals.
        </p>
      </div>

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
            viewport={{ once: true }}
            transition={{
              delay: 0.2 + i * 0.08,
              duration: 0.4,
              ease: "easeOut",
            }}
            whileHover={{ y: -3 }}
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
  );
}

export default BioCard;
