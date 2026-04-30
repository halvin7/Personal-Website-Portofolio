import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { Award } from 'lucide-react'
import { certifications } from '../data'

export default function Certifications() {
  return (
    <section id="certifications" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionHeader icon={<Award size={22} />} title="Certifications" />
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <FadeIn key={cert.id} delay={i * 0.08}>
              <div
                className="group bg-card border border-border rounded-2xl p-6 card-hover relative overflow-hidden"
              >
                {/* Logo badge */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-xs mb-5"
                  style={{ backgroundColor: cert.bg, color: cert.color, border: `1px solid ${cert.color}33` }}
                >
                  {cert.logo}
                </div>

                <p className="font-display font-semibold text-text text-sm leading-snug mb-2">
                  {cert.name}
                </p>
                <p className="text-muted text-xs font-body mb-3">{cert.org}</p>
                <span
                  className="inline-block px-2 py-0.5 rounded-full text-xs font-mono"
                  style={{ backgroundColor: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}30` }}
                >
                  {cert.year}
                </span>

                {/* Glow */}
                <div
                  className="absolute -bottom-4 -right-4 w-24 h-24 opacity-10 blur-2xl rounded-full pointer-events-none group-hover:opacity-20 transition-opacity"
                  style={{ backgroundColor: cert.color }}
                />
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
