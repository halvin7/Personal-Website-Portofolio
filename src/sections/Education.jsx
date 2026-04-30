import FadeIn from "../components/FadeIn";
import SectionHeader from "../components/SectionHeader";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <FadeIn>
          <SectionHeader icon={<GraduationCap size={22} />} title="Education" />
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative bg-card border border-border rounded-2xl p-8 md:p-10 card-hover overflow-hidden max-w-3xl">
            {/* Accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-accent to-accent/20 rounded-l-2xl" />

            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Icon */}
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-accent-muted border border-accent/20 flex items-center justify-center">
                <GraduationCap size={28} className="text-accent" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-display font-bold text-xl text-text mb-1">
                  Bachelor of Computer Science
                </h3>
                <p className="text-accent font-medium text-sm mb-4">
                  PResident University
                </p>

                <div className="flex flex-wrap gap-4 text-sm text-muted font-body mb-5">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-subtle" /> 2020 – 2023
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-accent font-mono text-xs font-medium">
                    GPA: 3.66 / 4.00
                  </span>
                </div>

                <p className="text-muted text-sm leading-relaxed font-body">
                  Get Scholarship from Jababeka
                </p>
              </div>
            </div>

            {/* Background glow */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent opacity-5 blur-2xl rounded-full pointer-events-none" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
