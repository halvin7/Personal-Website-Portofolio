import { motion } from "motion/react";

function ProjectIndicator({ start, total, visible, onChange }) {
  const pageCount = total - visible + 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: 0.4,
      }}
      className="flex justify-center gap-2 mt-8"
    >
      {Array.from({
        length: pageCount,
      }).map((_, i) => (
        <motion.button
          key={i}
          onClick={() => onChange(i)}
          whileHover={{
            scale: 1.2,
          }}
          className={`rounded-full transition-all duration-300 ${
            start === i
              ? "w-6 h-2 bg-accent"
              : "w-2 h-2 bg-subtle hover:bg-muted"
          }`}
          aria-label={`Go to project ${i + 1}`}
        />
      ))}
    </motion.div>
  );
}

export default ProjectIndicator;
