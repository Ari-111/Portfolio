"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import ResumeModal from "./ResumeModal";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <section id="about" className="py-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-4">About</h2>
          <p className="text-[var(--muted)] leading-relaxed">
            Driven by a passion to push the boundaries of technology, I specialize in AI, machine learning, 
            and fintech—crafting innovative solutions that make a real impact. As CTO of{" "}
            <span className="text-[var(--foreground)] font-medium">Moneybh.ai</span>, I build intelligent investment 
            platforms and real-time finance communities. I thrive on building production-grade AI products 
            end-to-end, turning creative ideas into breakthrough projects. I believe in the power of 
            technology to shape a better future and am always eager to explore exciting collaborations.{" "}
            <button 
              onClick={() => setIsResumeOpen(true)}
              className="text-[var(--foreground)] font-medium underline underline-offset-2 hover:text-[var(--primary)] transition-colors"
            >
              See my full resume here
            </button>
          </p>
        </motion.div>
      </section>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}
