import { motion } from 'motion/react'

export default function SectionHeader({ icon, title }) {
  return (
    <div className="flex items-center gap-3 mb-12">
      <span className="text-accent text-xl">{icon}</span>
      <h2 className="font-display font-bold text-2xl md:text-3xl text-text tracking-tight">
        {title}
      </h2>
      <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent ml-4" />
    </div>
  )
}
