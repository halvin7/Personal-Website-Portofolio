import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function ExperienceNavigation({ active, total, prev, next }) {
  return (
    <div className="flex items-center gap-2">
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={prev}
        className="w-9 h-9 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
        aria-label="Previous"
      >
        <ChevronLeft size={16} />
      </motion.button>

      <span className="font-mono text-xs text-muted w-12 text-center">
        {active + 1} / {total}
      </span>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={next}
        className="w-9 h-9 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
        aria-label="Next"
      >
        <ChevronRight size={16} />
      </motion.button>
    </div>
  );
}

export default ExperienceNavigation;
