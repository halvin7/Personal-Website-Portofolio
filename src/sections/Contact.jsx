import { useState } from 'react'
import FadeIn from '../components/FadeIn'
import SectionHeader from '../components/SectionHeader'
import { Mail, Send, Github, Linkedin, Twitter, CheckCircle } from 'lucide-react'

const socials = [
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@yourname.dev' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionHeader icon={<Mail size={22} />} title="Contact" />
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <FadeIn delay={0.1}>
            <div className="space-y-6">
              <div>
                <h3 className="font-display font-bold text-2xl text-text mb-3">
                  Let's work together
                </h3>
                <p className="text-muted font-body leading-relaxed">
                  I'm currently open to new opportunities. Whether you have a project
                  in mind, a question, or just want to say hi — my inbox is always open.
                </p>
              </div>

              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-card border border-border hover:border-accent/40 hover:text-accent text-muted flex items-center justify-center transition-all"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <p className="text-xs font-mono text-muted mb-1">Available for</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['Full-time roles', 'Freelance projects', 'Consultations', 'Open Source'].map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-xs text-accent font-body">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn delay={0.2}>
            <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-muted mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-surface border border-border focus:border-accent/50 rounded-xl px-4 py-3 text-sm font-body text-text placeholder-subtle outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-muted mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@email.com"
                    className="w-full bg-surface border border-border focus:border-accent/50 rounded-xl px-4 py-3 text-sm font-body text-text placeholder-subtle outline-none transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-muted mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full bg-surface border border-border focus:border-accent/50 rounded-xl px-4 py-3 text-sm font-body text-text placeholder-subtle outline-none transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-display font-medium text-sm transition-all ${
                  sent
                    ? 'bg-green-600 text-white'
                    : 'bg-accent hover:bg-accent-hover text-white glow-accent hover:scale-[1.01] active:scale-[0.99]'
                }`}
              >
                {sent ? (
                  <><CheckCircle size={16} /> Message Sent!</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
