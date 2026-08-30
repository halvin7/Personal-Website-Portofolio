import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function ProjectCard({ project, delay }) {
  const previewColors = ["#1a0d00", "#001a0d", "#0d0019", "#001a1a"];

  const i = project.id % previewColors.length;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
        scale: 0.96,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        delay,
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -8,
        transition: {
          duration: 0.25,
        },
      }}
      className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col"
    >
      {/* Preview */}
      <div
        className="h-44 relative overflow-hidden flex items-center justify-center"
        style={{
          background: `linear-gradient(
            135deg,
            ${previewColors[i]},
            #111
          )`,
        }}
      >
        {/* Background glow */}
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 40%, rgba(230,51,41,0.3) 0%, transparent 60%)",
          }}
          whileHover={{
            scale: 1.2,
          }}
          transition={{
            duration: 0.5,
          }}
        />

        {/* Project name */}
        <motion.span
          className="font-display font-bold text-3xl text-text/10 select-none tracking-tight"
          whileHover={{
            scale: 1.05,
          }}
          transition={{
            duration: 0.3,
          }}
        >
          {project.name}
        </motion.span>

        {/* Preview buttons */}
        <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg bg-bg/60 backdrop-blur-sm border border-border flex items-center justify-center hover:border-accent/40 hover:text-accent text-muted transition-colors"
            aria-label={`Open ${project.name} live demo`}
          >
            <ExternalLink size={13} />
          </motion.a>

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg bg-bg/60 backdrop-blur-sm border border-border flex items-center justify-center hover:border-accent/40 hover:text-accent text-muted transition-colors"
            aria-label={`Open ${project.name} GitHub`}
          >
            <FaGithub size={14} />
          </motion.a>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <motion.h3
          className="font-display font-bold text-text text-lg mb-2"
          whileHover={{ x: 3 }}
        >
          {project.name}
        </motion.h3>

        <p className="text-muted text-sm font-body leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: delay + 0.1 + i * 0.03,
                duration: 0.3,
              }}
              className="px-2 py-0.5 bg-surface border border-border rounded-md text-xs font-mono text-muted"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <motion.a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 3 }}
            className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover text-xs font-display font-medium transition-colors"
          >
            <ExternalLink size={12} />
            Live Demo
          </motion.a>

          <span className="text-border">|</span>

          <motion.a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 3 }}
            className="inline-flex items-center gap-1.5 text-muted hover:text-text text-xs font-display font-medium transition-colors"
          >
            <FaGithub size={12} />
            GitHub
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;
