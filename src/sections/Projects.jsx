import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Layers, ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { projects } from '../data'

const VISIBLE = 3

export default function Projects() {
  const [start, setStart] = useState(0)
  const [dir, setDir] = useState(1)

  const canPrev = start > 0
  const canNext = start + VISIBLE < projects.length

  const prev = () => {
    if (!canPrev) return
    setDir(-1)
    setStart((s) => s - 1)
  }

  const next = () => {
    if (!canNext) return
    setDir(1)
    setStart((s) => s + 1)
  }

  const visible = projects.slice(start, start + VISIBLE)

  return (
    <section id="projects" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <div className="flex items-center justify-between flex-wrap gap-4 mb-12">
            <SectionHeader icon={<Layers size={22} />} title="Projects" />
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                disabled={!canPrev}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                  canPrev
                    ? 'bg-card border-border hover:border-accent/40 hover:text-accent text-muted'
                    : 'bg-card border-border/30 text-subtle cursor-not-allowed'
                }`}
                aria-label="Previous"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-xs text-muted w-16 text-center">
                {start + 1}–{Math.min(start + VISIBLE, projects.length)} / {projects.length}
              </span>
              <button
                onClick={next}
                disabled={!canNext}
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                  canNext
                    ? 'bg-card border-border hover:border-accent/40 hover:text-accent text-muted'
                    : 'bg-card border-border/30 text-subtle cursor-not-allowed'
                }`}
                aria-label="Next"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </FadeIn>

        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={start}
              custom={dir}
              initial={{ opacity: 0, x: dir > 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir > 0 ? -60 : 60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid md:grid-cols-3 gap-6"
            >
              {visible.map((project, i) => (
                <ProjectCard key={project.id} project={project} delay={i * 0.06} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: projects.length - VISIBLE + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setDir(i > start ? 1 : -1); setStart(i) }}
              className={`rounded-full transition-all duration-300 ${
                start === i ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-subtle hover:bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, delay }) {
  const previewColors = ['#1a0d00', '#001a0d', '#0d0019', '#001a1a']
  const i = project.id % previewColors.length

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col"
    >
      {/* Preview area */}
      <div
        className="h-44 relative overflow-hidden flex items-center justify-center"
        style={{ background: `linear-gradient(135deg, ${previewColors[i]}, #111)` }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(230,51,41,0.3) 0%, transparent 60%)' }}
        />
        <span className="font-display font-bold text-3xl text-text/10 select-none tracking-tight">
          {project.name}
        </span>
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <a href={project.liveUrl} className="w-8 h-8 rounded-lg bg-bg/60 backdrop-blur-sm border border-border flex items-center justify-center hover:border-accent/40 hover:text-accent text-muted transition-colors">
            <ExternalLink size={13} />
          </a>
          <a href={project.githubUrl} className="w-8 h-8 rounded-lg bg-bg/60 backdrop-blur-sm border border-border flex items-center justify-center hover:border-accent/40 hover:text-accent text-muted transition-colors">
            <Github size={13} />
          </a>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-bold text-text text-lg mb-2">{project.name}</h3>
        <p className="text-muted text-sm font-body leading-relaxed mb-4 flex-1">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 bg-surface border border-border rounded-md text-xs font-mono text-muted">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <a href={project.liveUrl} className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover text-xs font-display font-medium transition-colors">
            <ExternalLink size={12} /> Live Demo
          </a>
          <span className="text-border">|</span>
          <a href={project.githubUrl} className="inline-flex items-center gap-1.5 text-muted hover:text-text text-xs font-display font-medium transition-colors">
            <Github size={12} /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  )
}
