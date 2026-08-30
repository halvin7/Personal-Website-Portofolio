import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function ProjectNavigation({
  start,
  visible,
  total,
  canPrev,
  canNext,
  onPrev,
  onNext,
}) {
  return (
    <div className="flex items-center gap-2">
      {/* Previous */}
      <motion.button
        onClick={onPrev}
        disabled={!canPrev}
        whileHover={canPrev ? { scale: 1.08 } : {}}
        whileTap={canPrev ? { scale: 0.95 } : {}}
        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
          canPrev
            ? "bg-card border-border hover:border-accent/40 hover:text-accent text-muted"
            : "bg-card border-border/30 text-subtle cursor-not-allowed"
        }`}
        aria-label="Previous"
      >
        <ChevronLeft size={16} />
      </motion.button>

      {/* Counter */}
      <span className="font-mono text-xs text-muted w-16 text-center">
        {start + 1}–{Math.min(start + visible, total)} / {total}
      </span>

      {/* Next */}
      <motion.button
        onClick={onNext}
        disabled={!canNext}
        whileHover={canNext ? { scale: 1.08 } : {}}
        whileTap={canNext ? { scale: 0.95 } : {}}
        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
          canNext
            ? "bg-card border-border hover:border-accent/40 hover:text-accent text-muted"
            : "bg-card border-border/30 text-subtle cursor-not-allowed"
        }`}
        aria-label="Next"
      >
        <ChevronRight size={16} />
      </motion.button>
    </div>
  );
}

export default ProjectNavigation;
