import { motion } from "motion/react";

function ExperienceSelector({ experiences, active, goTo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        delay: 0.2,
      }}
      className="grid md:grid-cols-3 gap-4 mb-8"
    >
      {experiences.map((e, i) => (
        <motion.button
          key={e.company}
          onClick={() => goTo(i)}
          whileHover={{
            y: -4,
            scale: 1.01,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
            active === i
              ? "bg-accent-muted border-accent/40 text-text"
              : "bg-card border-border text-muted hover:border-subtle"
          }`}
        >
          <div className="flex items-center gap-3">
            <img
              src={e.logo}
              alt={e.company}
              className="w-12 h-12 object-contain rounded-md"
            />

            <div className="min-w-0">
              <p
                className={`font-display font-semibold text-sm truncate ${
                  active === i ? "text-text" : "text-text/70"
                }`}
              >
                {e.role}
              </p>

              <p className="text-xs truncate" style={{ color: e.companyColor }}>
                {e.company}
              </p>
            </div>
          </div>
        </motion.button>
      ))}
    </motion.div>
  );
}

export default ExperienceSelector;
