import { motion } from "motion/react";
import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { User, Target, Code2, Zap, Users, Brain, Camera } from "lucide-react";

const traits = [
  { icon: Target, label: "Problem Solver" },
  { icon: Code2, label: "Clean Code Advocate" },
  { icon: Zap, label: "Lifelong Learner" },
  { icon: Users, label: "Team Player" },
  { icon: Brain, label: "Analytical Thinker" },
  { icon: User, label: "Self-Driven" },
];

/* ── Animated Name-Tag / ID Card ── */
function NameTagCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, rotateY: 3, rotateX: 3 }}
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
      className="relative w-full max-w-xs mx-auto"
    >
      {/* Card body */}
      <div className="relative bg-gradient-to-br from-card via-surface to-card border border-border rounded-3xl overflow-hidden shadow-2xl">
        {/* Top accent strip */}
        <div className="h-2 w-full bg-gradient-to-r from-accent via-red-400 to-accent" />

        {/* Header brand */}
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">
            ID Cards
          </span>
          <span className="font-mono text-[10px] text-subtle">#SWE-2025</span>
        </div>

        {/* Photo area */}
        <div className="flex justify-center py-5">
          <div className="relative">
            {/* Photo frame */}
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(230,51,41,0)",
                  "0 0 0 8px rgba(230,51,41,0.12)",
                  "0 0 0 0 rgba(230,51,41,0)",
                ],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-accent/30 bg-surface relative"
            >
              {/* Placeholder — replace src with your photo */}
              <img
                src="/src/assets/photo/foto.JPG"
                alt="Halvin Wijaya Sutanto"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              {/* Fallback when no photo */}
              {/* <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-accent-muted to-surface">
                <Camera size={22} className="text-accent mb-1.5" />
                <p className="text-[9px] font-mono text-accent text-center leading-tight px-2">
                  Add photo.jpg
                  <br />
                  to /public
                </p>
              </div> */}
            </motion.div>

            {/* Online dot */}
            <motion.div
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-card"
            />
          </div>
        </div>

        {/* Info */}
        <div className="text-center px-5 pb-2">
          <h3 className="font-display font-bold text-lg text-text leading-tight">
            Halvin Wijaya Sutanto
          </h3>
          <p className="text-accent text-xs font-mono mt-1">
            Software Engineer
          </p>
          <p className="text-muted text-xs font-body mt-0.5">
            Jakarta, Indonesia 🇮🇩
          </p>
        </div>

        {/* Divider */}
        <div className="mx-5 my-3 h-px bg-border" />

        {/* Skill chips */}
        <div className="flex flex-wrap justify-center gap-1.5 px-5 pb-5">
          {[".NET", "React", "Java", "TypeScript", "Full-Stack"].map((s) => (
            <span
              key={s}
              className="px-2 py-0.5 bg-accent-muted border border-accent/20 rounded-full text-[10px] font-mono text-accent"
            >
              {s}
            </span>
          ))}
        </div>

        {/* Scanline effect */}
        <motion.div
          animate={{ y: ["-100%", "200%"] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 2,
          }}
          className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none"
        />

        {/* Corner glow */}
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent opacity-10 blur-2xl rounded-full pointer-events-none" />
      </div>

      {/* Shadow reflection */}
      <div className="absolute -bottom-3 left-4 right-4 h-8 bg-accent/10 blur-xl rounded-full" />
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionHeader icon={<User size={22} />} title="About Me" />
        </FadeIn>

        <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-12 items-start">
          {/* ── LEFT: Bio card ── */}
          <FadeIn delay={0.1}>
            <div className="bg-card border border-border rounded-2xl p-8 h-full space-y-6">
              <div>
                <h3 className="font-display font-bold text-xl text-text mb-3">
                  Who I Am
                </h3>
                <p className="text-text/75 font-body text-sm leading-relaxed mb-3">
                  Dynamic IT professional with hands-on experience in full-stack
                  development, application support, and business process
                  optimization. I thrive on gathering requirements,
                  troubleshooting complex systems, and collaborating with
                  cross-functional teams.
                </p>
                <p className="text-muted font-body text-sm leading-relaxed">
                  Proficient in full-stack development and .NET. Proven ability
                  to analyze complex problems, document technical processes, and
                  drive system enhancements that align with business goals.
                </p>
              </div>

              {/* Traits grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {traits.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 bg-surface border border-border rounded-xl px-3 py-2.5 group hover:border-accent/30 transition-colors"
                  >
                    <Icon size={13} className="text-accent shrink-0" />
                    <span className="text-xs font-body text-text/65 group-hover:text-text/90 transition-colors">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent hover:bg-accent-hover text-white text-xs font-display font-medium rounded-lg transition-all glow-accent"
                >
                  Let's Connect →
                </a>
                <a
                  href="https://www.linkedin.com/in/halvin-wijaya-sutanto/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-border hover:border-accent/40 text-muted hover:text-text text-xs font-display font-medium rounded-lg transition-all"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </FadeIn>

          {/* ── CENTER: Name-tag card ── */}
          <div className="flex items-center justify-center py-4">
            <NameTagCard />
          </div>

          {/* ── RIGHT: Languages + soft/hard skills card ── */}
          <FadeIn delay={0.2} direction="left">
            <div className="bg-card border border-border rounded-2xl p-8 h-full space-y-6">
              <div>
                <p className="text-xs font-mono text-muted mb-3 uppercase tracking-wider">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {["English", "Indonesian", "Mandarin (Tiociu)"].map(
                    (lang) => (
                      <span
                        key={lang}
                        className="px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-xs text-accent font-body"
                      >
                        {lang}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-muted mb-3 uppercase tracking-wider">
                  Soft Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Leadership",
                    "Teamwork",
                    "Communication",
                    "Analytical",
                    "Project Management",
                    "Time Management",
                    "Problem Solving",
                    "Critical Thinking",
                  ].map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-surface border border-border rounded-lg text-xs font-body text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-muted mb-3 uppercase tracking-wider">
                  Technical Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "Full Stack Development",
                    "DBMS & Querying",
                    "Technical Support",
                    "SDLC",
                    "Prompt Engineering",
                    "REST API",
                    "WPF Development",
                  ].map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-surface border border-border rounded-lg text-xs font-body text-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
