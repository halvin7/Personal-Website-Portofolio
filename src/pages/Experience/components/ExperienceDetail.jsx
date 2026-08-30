import { motion, AnimatePresence } from "motion/react";
import { MapPin, Calendar, CheckCircle2 } from "lucide-react";

function ExperienceDetail({ exp, active, dir }) {
  const variants = {
    enter: (d) => ({
      opacity: 0,
      x: d > 0 ? 60 : -60,
    }),

    center: {
      opacity: 1,
      x: 0,
    },

    exit: (d) => ({
      opacity: 0,
      x: d > 0 ? -60 : 60,
    }),
  };

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={active}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="bg-card border border-border rounded-2xl p-8 md:p-10 relative overflow-hidden"
        >
          {/* Accent bar */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.15,
            }}
            style={{ originY: 0 }}
            className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent/10 rounded-l-2xl"
          />

          <div className="flex flex-col md:flex-row gap-6">
            {/* Company Logo */}
            <motion.img
              src={exp.logo}
              alt={exp.company}
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.4,
                delay: 0.1,
              }}
              className="w-12 h-12 object-contain rounded-md bg-white"
            />

            {/* Info */}
            <div className="flex-1">
              <motion.h3
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.15,
                }}
                className="font-display font-bold text-xl text-text"
              >
                {exp.role}
              </motion.h3>

              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.2,
                }}
                className="font-medium text-sm mt-0.5"
                style={{
                  color: exp.companyColor,
                }}
              >
                {exp.company}
              </motion.p>

              {/* Period + Location */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 0.25,
                }}
                className="flex flex-wrap gap-3 text-xs text-muted font-body mt-2"
              >
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} />
                  {exp.period}
                </span>

                <span className="flex items-center gap-1.5">
                  <MapPin size={12} />
                  {exp.location}
                </span>
              </motion.div>

              {/* Bullet Points */}
              <div className="mt-5 space-y-3">
                {exp.bullets.map((bullet, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + i * 0.08,
                    }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-accent mt-0.5 shrink-0"
                    />

                    <p className="text-text/70 text-sm font-body leading-relaxed">
                      {bullet}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Image */}
            <motion.div
              initial={{
                opacity: 0,
                x: 30,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.5,
                delay: 0.2,
              }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent rounded-2xl blur-xl opacity-60 group-hover:opacity-80 transition" />

              <motion.img
                src={exp.img}
                alt="Work Illustration"
                whileHover={{
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.4,
                }}
                className="relative w-full h-[260px] md:h-[320px] object-cover rounded-2xl border border-border shadow-lg"
              />
            </motion.div>
          </div>

          {/* Background glow */}
          <div
            className="absolute -bottom-6 -right-6 w-32 h-32 opacity-10 blur-2xl rounded-full"
            style={{
              backgroundColor: exp.companyColor,
            }}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default ExperienceDetail;
