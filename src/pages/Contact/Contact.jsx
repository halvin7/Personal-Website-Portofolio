import { useState } from "react";
import { motion } from "motion/react";
import SectionHeader from "@components/SectionHeader";
import { Mail } from "lucide-react";

import ContactForm from "./components/ContactForm";
import ContactCard from "./components/ContactCard";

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
        body: JSON.stringify(form),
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
            viewport={{ once: true, amount: 0.2 }}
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

            <ContactCard />
          </motion.div>

          {/* Form */}
          <ContactForm
            form={form}
            setForm={setForm}
            handleSubmit={handleSubmit}
            sending={sending}
            sent={sent}
            error={error}
          />
        </div>
      </div>
    </section>
  );
}
