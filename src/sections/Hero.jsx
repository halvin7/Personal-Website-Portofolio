import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Download, MapPin, Phone, Mail } from "lucide-react";
import { stats } from "../data";

const roles = "Software Engineer";
export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(
          () => setDisplayed(current.slice(0, displayed.length + 1)),
          60,
        );
      } else {
        timeout = setTimeout(() => setTyping(false), 2200);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  const codeLines = [
    { key: "name", val: '"Halvin Wijaya Sutanto"', color: "text-yellow-300" },
    { key: "role", val: '"Software Engineer"', color: "text-green-300" },
    { key: "location", val: '"Jakarta, Indonesia"', color: "text-blue-300" },
    {
      key: "focus",
      val: '["Full-Stack", ".NET", "React"]',
      color: "text-pink-300",
    },
    {
      key: "passion",
      val: '"Building scalable solutions"',
      color: "text-orange-300",
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* bg glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-accent opacity-[0.05] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] rounded-full bg-red-800 opacity-[0.06] blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ── LEFT ── */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-accent font-mono text-sm mb-4 tracking-widest uppercase flex items-center gap-2"
            >
              <span className="w-8 h-px bg-accent" /> Hi, I'm
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.2,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-text leading-[1.08] mb-3"
            >
              Halvin Wijaya
              <br />
              <span className="text-gradient">Sutanto</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="font-display font-semibold text-xl md:text-2xl text-muted mb-6 h-9 flex items-center"
            >
              <span className="text-accent mr-1">&gt;</span>
              {displayed}
              <span className="ml-0.5 w-0.5 h-6 bg-accent animate-blink inline-block" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="text-muted font-body text-base leading-relaxed mb-5 max-w-md"
            >
              Dynamic IT professional with experience in full-stack development,
              application support, and business process optimization. Passionate
              about leveraging technology to create efficient, user-focused
              solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-3 text-xs text-muted font-mono mb-8"
            >
              <span className="flex items-center gap-1.5">
                <MapPin size={12} className="text-accent" />
                Jakarta, Indonesia
              </span>
              <span className="flex items-center gap-1.5">
                <Phone size={12} className="text-accent" />
                +62 896 6770 9196
              </span>
              <span className="flex items-center gap-1.5">
                <Mail size={12} className="text-accent" />
                halvinwijayas7@gmail.com
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-14"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-hover text-white font-display font-medium rounded-lg transition-all duration-200 glow-accent hover:scale-[1.02] active:scale-[0.98]"
              >
                View My Work <ArrowRight size={15} />
              </a>
              <a
                href="https://www.linkedin.com/in/halvin-wijaya-sutanto/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border hover:border-subtle text-text font-display font-medium rounded-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                LinkedIn <Download size={15} />
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5 pt-6 border-t border-border"
            >
              {stats.map((stat, i) => (
                <div key={i}>
                  <span className="font-display font-bold text-2xl text-accent block">
                    {stat.value}
                  </span>
                  <span className="text-muted text-xs font-body mt-0.5 block">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── RIGHT — Code card ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="relative bg-card border border-border rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-3 font-mono text-xs text-muted">
                  halvin.config.ts
                </span>
              </div>
              <div className="p-7 font-mono text-sm leading-7">
                <p className="text-subtle">{"// 👨‍💻 developer profile"}</p>
                <p>
                  <span className="text-blue-400">const </span>
                  <span className="text-yellow-200">halvin</span>
                  <span className="text-text"> = {"{"}</span>
                </p>
                {codeLines.map((line, i) => (
                  <motion.p
                    key={line.key}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.12 }}
                    className="pl-6"
                  >
                    <span className="text-red-300">{line.key}</span>
                    <span className="text-subtle">: </span>
                    <span className={line.color}>{line.val}</span>
                    <span className="text-subtle">,</span>
                  </motion.p>
                ))}
                <p className="text-text">{"}"}</p>
                <p className="mt-4 text-subtle">
                  {"// ready to build something great?"}
                </p>
                <p>
                  <span className="text-yellow-200">console</span>
                  <span className="text-subtle">.</span>
                  <span className="text-blue-300">log</span>
                  <span className="text-text">(</span>
                  <span className="text-green-300">
                    "Let's collaborate! 🚀"
                  </span>
                  <span className="text-text">);</span>
                </p>
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-accent opacity-8 blur-3xl rounded-full pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
