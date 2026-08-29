import { motion } from "motion/react";
import SectionHeader from "@components/SectionHeader";
import { GraduationCap, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="scroll-mt-24 py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionHeader icon={<GraduationCap size={22} />} title="Education" />
        </motion.div>

        {/* Education Card */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            y: -5,
          }}
          className="relative bg-card border border-border rounded-2xl p-8 md:p-10 card-hover overflow-hidden max-w-3xl"
        >
          {/* Accent bar */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: "top" }}
            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent/20 rounded-l-2xl"
          />

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Icon */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.7,
                rotate: -10,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                scale: 1.08,
                rotate: 3,
              }}
              className="shrink-0 w-16 h-16 rounded-2xl bg-accent-muted border border-accent/20 flex items-center justify-center"
            >
              <GraduationCap size={28} className="text-accent" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex-1"
            >
              <h3 className="font-display font-bold text-xl text-text mb-1">
                Bachelor of Computer Science
              </h3>

              <p className="text-accent font-medium text-sm mb-4">
                President University
              </p>

              <div className="flex flex-wrap gap-4 text-sm text-muted font-body mb-5">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-subtle" />
                  2020 – 2023
                </span>

                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: 0.5,
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-accent font-mono text-xs font-medium"
                >
                  GPA: 3.66 / 4.00
                </motion.span>
              </div>

              <p className="text-muted text-sm leading-relaxed font-body">
                Get Scholarship from Jababeka
              </p>
            </motion.div>
          </div>

          {/* Background glow */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.05 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              delay: 0.4,
            }}
            className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent blur-2xl rounded-full pointer-events-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
