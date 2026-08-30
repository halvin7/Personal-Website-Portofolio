import { motion } from "motion/react";

function ContactCard() {
  const tags = ["Full-time roles", "Freelance projects", "Open Source"];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
        scale: 0.97,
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
        duration: 0.6,
        delay: 0.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -4,
      }}
      className="bg-card border border-border rounded-2xl p-6"
    >
      <p className="text-xs font-mono text-muted mb-1">Available for</p>

      <div className="flex flex-wrap gap-2 mt-2">
        {tags.map((tag, i) => (
          <motion.span
            key={tag}
            initial={{
              opacity: 0,
              scale: 0.8,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.4,
              delay: 0.35 + i * 0.08,
            }}
            className="px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-xs text-accent font-body"
          >
            {tag}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default ContactCard;
