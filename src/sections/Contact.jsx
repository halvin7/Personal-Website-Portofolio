import { useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "@components/SectionHeader";
import { Mail, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSent(true);

        setForm({
          name: "",
          email: "",
          message: "",
        });

        setTimeout(() => {
          setSent(false);
        }, 3000);
      } else {
        setError(result.message || "Something went wrong.");
      }
    } catch (error) {
      setError("Unable to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-24">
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
          <SectionHeader icon={<Mail size={22} />} title="Contact" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-text mb-3">
                Let's work together
              </h3>

              <p className="text-muted font-body leading-relaxed">
                I'm currently open to new opportunities. Whether you have a
                project in mind, a question, or just want to say hi — my inbox
                is always open.
              </p>
            </div>

            {/* Availability */}
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -4 }}
              className="bg-card border border-border rounded-2xl p-6"
            >
              <p className="text-xs font-mono text-muted mb-1">Available for</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {["Full-time roles", "Freelance projects", "Open Source"].map(
                  (tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{
                        opacity: 0,
                        scale: 0.8,
                      }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        delay: 0.35 + i * 0.08,
                      }}
                      className="px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-xs text-accent font-body"
                    >
                      {tag}
                    </motion.span>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-card border border-border rounded-2xl p-8 space-y-5"
          >
            {/* Name + Email */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-muted mb-2">
                  Name
                </label>

                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                  placeholder="Your name"
                  className="w-full bg-surface border border-border focus:border-accent/50 rounded-xl px-4 py-3 text-sm font-body text-text placeholder-subtle outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-muted mb-2">
                  Email
                </label>

                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  placeholder="you@email.com"
                  className="w-full bg-surface border border-border focus:border-accent/50 rounded-xl px-4 py-3 text-sm font-body text-text placeholder-subtle outline-none transition-colors"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-mono text-muted mb-2">
                Message
              </label>

              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                placeholder="Tell me about your project..."
                className="w-full bg-surface border border-border focus:border-accent/50 rounded-xl px-4 py-3 text-sm font-body text-text placeholder-subtle outline-none transition-colors resize-none"
              />
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-500"
              >
                {error}
              </motion.p>
            )}

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={sending}
              whileHover={!sending ? { scale: 1.01 } : {}}
              whileTap={!sending ? { scale: 0.99 } : {}}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-display font-medium text-sm transition-all ${
                sent
                  ? "bg-green-600 text-white"
                  : "bg-accent hover:bg-accent-hover text-white glow-accent"
              } ${sending ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {sent ? (
                <>
                  <CheckCircle size={16} />
                  Message Sent!
                </>
              ) : sending ? (
                <>
                  <Send size={16} />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
