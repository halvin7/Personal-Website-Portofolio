import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-accent font-mono font-bold">&lt;/&gt;</span>
          <span className="font-display font-semibold text-text text-sm">YourName</span>
        </div>

        <p className="text-muted text-xs font-body">
          © 2024 Your Name. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
            <a key={i} href="#" className="text-muted hover:text-text transition-colors">
              <Icon size={16} />
            </a>
          ))}

          <button
            onClick={scrollTop}
            className="w-8 h-8 rounded-lg bg-accent hover:bg-accent-hover text-white flex items-center justify-center transition-colors ml-2"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
