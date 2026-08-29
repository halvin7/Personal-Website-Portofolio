import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-accent opacity-[0.06] blur-[140px] pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          {/* Hello */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.7,
            }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-10 h-px bg-accent" />
            <span className="text-accent font-mono text-sm tracking-[0.25em] uppercase">
              Hello
            </span>
            <span className="w-10 h-px bg-accent" />
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.5,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[1] tracking-tight text-text"
          >
            I'm <span className="text-gradient">Halvin</span>
          </motion.h1>

          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7,
              duration: 0.8,
            }}
            className="mt-5 flex items-center gap-3"
          >
            <span className="text-accent font-mono text-xl md:text-2xl">
              &gt;
            </span>

            <motion.span
              className="font-display font-semibold text-xl md:text-3xl text-white inline-block"
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: "easeOut",
              }}
            >
              Software Engineer
            </motion.span>

            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
              className="w-0.5 h-7 md:h-8 bg-accent"
            />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.9,
              duration: 0.8,
            }}
            className="mt-7 max-w-2xl text-white font-body text-base md:text-lg leading-relaxed"
          >
            I build modern, scalable, and user-focused digital solutions with a
            passion for turning ideas into meaningful products.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 1.1,
              duration: 0.8,
            }}
            className="flex flex-wrap justify-center gap-4 mt-10"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-red-500 text-text hover:text-white font-display font-medium rounded-lg transition-all duration-200 hover:scale-[1.03]"
            >
              View My Work
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.8 }}
            className="mt-20 flex flex-col items-center gap-3 text-muted hover:text-accent transition-colors"
          >
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
              Scroll to explore
            </span>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown size={17} />
            </motion.div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
