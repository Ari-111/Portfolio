"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const experiences = [
  {
    role: "CTO & Co-founder",
    company: "Moneybh.ai",
    type: "AI-driven fintech platform",
    period: "2025 - Present",
    logo: "/experience/moneybhai.png",
    description:
      "I architect and build an AI investment platform and created TradeTalkies, a real-time investor network. Integrated brokerage APIs and designed portfolio recommendation systems.",
    highlights: ["AI Investment Platform", "TradeTalkies", "Brokerage APIs"],
  },
  {
    role: "CTO",
    company: "WebSeva",
    type: "Nonprofit technology organization",
    period: "2024 - Present",
    logo: "/experience/webseva.png",
    description:
      "I lead nonprofit technology initiatives, building websites and digital platforms for NGOs. I manage volunteer developers and create scalable templates for rapid deployments.",
    highlights: ["NGO Platforms", "Volunteer Management", "Scalable Templates"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="experience" className="py-10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">Work Experience</h2>

        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="bg-[var(--card)] rounded-xl border border-[var(--border)] p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                {/* Company logo */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[var(--card-hover)] rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden border border-[var(--border)]">
                  <Image
                    src={exp.logo}
                    alt={exp.company}
                    width={48}
                    height={48}
                    className="object-contain w-8 h-8 sm:w-10 sm:h-10"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 mb-1">
                    <div>
                      <h3 className="font-semibold text-[var(--foreground)] text-sm sm:text-base">{exp.company}</h3>
                      <p className="text-xs sm:text-sm text-[var(--primary)] font-medium">{exp.role}</p>
                    </div>
                    <span className="text-xs text-[var(--muted)] bg-[var(--border)] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full flex-shrink-0 self-start">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--muted)] mb-3">{exp.type}</p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-3">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="text-xs px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-md"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
