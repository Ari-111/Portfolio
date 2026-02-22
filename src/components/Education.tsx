"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const education = [
  {
    degree: "Bachelor of Technology",
    institution: "Your College Name",
    period: "2023 - 2027",
    logo: "🎓",
  },
];

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="education" className="py-10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6">Education</h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="flex items-center gap-4"
            >
              {/* Institution logo placeholder */}
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                {edu.logo}
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[var(--foreground)]">{edu.institution}</h3>
                <p className="text-sm text-[var(--muted)]">
                  Bachelor of <span className="text-[var(--primary)]">T</span>echnology
                </p>
              </div>

              {/* Period */}
              <p className="text-sm text-[var(--muted)] flex-shrink-0">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
