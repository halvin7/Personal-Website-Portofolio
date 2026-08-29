import { motion } from "motion/react";

export default function FadeIn({ children, delay = 0, duration = 0.6 }) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        filter: "blur(6px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
