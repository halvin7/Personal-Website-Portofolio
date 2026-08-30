import { motion } from "motion/react";
import { Send, CheckCircle } from "lucide-react";

function ContactForm({ form, setForm, handleSubmit, sending, sent, error }) {
  return (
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
        {/* Name */}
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

        {/* Email */}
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
          initial={{
            opacity: 0,
            y: -5,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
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
  );
}
export default ContactForm;
