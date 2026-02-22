"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "VakeelAI",
    date: "January 2025",
    description:
      "AI legal research assistant for Indian court judgments. Enables natural-language legal search, automated case summarization, and structured case note generation.",
    tech: ["Next.js", "OpenAI", "Gemini", "MongoDB"],
    images: [
      "/Vakeel.ai/Vakeel ai demo.png",
      "/Vakeel.ai/Enterprise.png",
      "/Vakeel.ai/search_results.png",
      "/Vakeel.ai/case_summary.png",
    ],
    highlighted: ["AI-powered", "legal research", "personalised study materials", "customised study schedules"],
    links: {
      demo: "https://vakeel-ai.vercel.app/",
      github: "https://github.com/Ari-111/vakeel-ai",
    },
  },
  {
    title: "HawkWatch",
    date: "November 2025",
    description:
      "Real-time AI surveillance platform analyzing live video streams to detect crimes, hazards, and emergencies with instant alerts.",
    tech: ["Next.js", "Gemini VLM", "TensorFlow.js"],
    images: [
      "/HAWKWATCH/hawkwatch.gif",
      "/HAWKWATCH/landing.gif",
    ],
    links: {
      demo: "https://hawkwatch.vercel.app/",
      github: "https://github.com/Ari-111/HAWKWATCH",
    },
  },
  {
    title: "UniversalAI",
    date: "August 2025",
    description:
      "Multi-tool AI assistant with memory and productivity integrations for Gmail, Calendar, Notion, and document workflows.",
    tech: ["Next.js", "OpenAI", "MongoDB"],
    images: [
      "/Universal-ai/mainscreen.png",
      "/Universal-ai/Login.png",
      "/Universal-ai/loading.png",
    ],
    links: {
      demo: "",
      github: "https://github.com/Ari-111/Universal-Ai",
    },
  },
  {
    title: "Agentic Honeypot",
    date: "January 2026",
    description:
      "AI scam detection and intelligence extraction system. An AI-powered conversational honeypot that detects scam messages, autonomously engages scammers using realistic personas, and extracts actionable intelligence such as UPI IDs, phone numbers, phishing URLs, and financial details.",
    tech: ["FastAPI", "OpenAI", "NLP", "Python", "REST API"],
    images: [],
    links: {
      demo: "",
      github: "https://github.com/Ari-111/HoneyPot",
    },
  },
];

function ImageCarousel({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) {
    return (
      <div className="h-44 bg-[var(--foreground)] p-6 flex flex-col justify-center relative">
        <div className="absolute top-3 left-3 flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--background)]/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--background)]/20" />
          <div className="w-2.5 h-2.5 rounded-full bg-[var(--background)]/20" />
        </div>
        <p className="text-[var(--background)]/60 text-xs mb-2">AI-Powered</p>
        <h3 className="text-[var(--background)] text-xl font-semibold">
          <span className="text-[var(--primary)]">{title}</span>
        </h3>
        <p className="text-[var(--background)]/80 text-sm mt-1">Made Simple</p>
      </div>
    );
  }

  const goToPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="h-44 bg-[#0F172A] relative overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentIndex]}
            alt={`${title} screenshot ${currentIndex + 1}`}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </>
      )}

      {/* Dots indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => {
                e.preventDefault();
                setCurrentIndex(idx);
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                idx === currentIndex ? "bg-white w-3" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="projects" className="py-10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-[var(--foreground)] text-[var(--background)] text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
            My Projects
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-2 sm:mb-3">
            Explore My Innovative Solutions
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mx-auto px-2">
            From socially impactful web apps to innovative hackathon solutions, here are some of my most notable projects.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="bg-[var(--card)] rounded-xl border border-[var(--border)] overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Project image carousel */}
              <ImageCarousel images={project.images} title={project.title} />

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-[var(--foreground)]">{project.title}</h4>
                  <span className="text-xs text-[var(--muted)]">{project.date}</span>
                </div>
                
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 bg-[var(--border)] text-[var(--muted)] rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-3 border-t border-[var(--border)]">
                  <a
                    href={project.links.github}
                    className="inline-flex items-center text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    <Github className="w-4 h-4 mr-1.5" />
                    Github
                  </a>
                  {project.links.demo && (
                    <a
                      href={project.links.demo}
                      className="inline-flex items-center text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 mr-1.5" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
