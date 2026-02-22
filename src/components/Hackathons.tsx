"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink, Trophy, Users } from "lucide-react";
import Image from "next/image";

const hackathons = [
  {
    name: "XLR8 Hackathon",
    venue: "Shri Venkateswara College, Delhi University",
    date: "April 2025",
    role: "Team Lead",
    achievement: "Winner",
    description: "Led my team to victory by building a business analytics platform that provides sophisticated statistical insights for small business owners. The system analyzes business data and generates actionable recommendations to help entrepreneurs understand growth trends, performance metrics, and optimization opportunities through intuitive dashboards.",
    image: "/Hackathons/xlr8.webp",
    links: {
      github: "",
      demo: "https://vgrowwww.vercel.app/login",
    },
  },
  {
    name: "VibeClash Hackathon (3-Day)",
    venue: "USAR, GGSIPU",
    date: "November 2025",
    role: "Team Lead",
    achievement: "Winner",
    description: "Led my team to build a winning mobile application for discovering nearby EV charging stations with real-time availability and queue information. The app integrates Google Maps to provide navigation, charger types, slot status, and station details, helping EV users locate and plan charging efficiently.",
    image: "/Hackathons/vibeclash.webp",
    links: {
      github: "https://github.com/Ari-111/EV-Charging-app",
      demo: "",
    },
  },
  {
    name: "NexHack Hackathon (Overnight)",
    venue: "IITM Janakpuri",
    date: "23–26 November 2025",
    role: "Team Lead",
    achievement: "Winner",
    description: "Led my team to first place by building an AI-powered honeypot system that detects scam messages and engages attackers using adaptive conversational personas. The system autonomously interacts with scammers and extracts fraud intelligence such as phone numbers, UPI IDs, and phishing links using NLP and AI agents.",
    image: "/Hackathons/nexverseiitmlogo.png",
    links: {
      github: "https://github.com/Ari-111/HoneyPot",
      demo: "",
    },
  },
  {
    name: "HackJNU 4.0 Hackathon",
    venue: "Jawaharlal Nehru University",
    date: "Jan–Feb 2026",
    role: "Team Lead",
    achievement: "Winner",
    description: "Led my team to victory with HawkWatch, a real-time AI surveillance platform that analyzes live video feeds to detect suspicious activities, crimes, and emergencies. The system generates alerts and incident reports automatically, enabling intelligent monitoring and rapid response in security environments.",
    image: "/Hackathons/hackjnu.webp",
    links: {
      github: "https://github.com/Ari-111/HAWKWATCH",
      demo: "",
    },
  },
];

export default function Hackathons() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="hackathons" className="py-10">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-[var(--foreground)] text-[var(--background)] text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
            Hackathons
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-2 sm:mb-3">
            Hackathon Champion & Team Leader
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] max-w-2xl mx-auto px-2">
            Won 4+ hackathons as Team Lead, leading my teams through intense 24-72 hour coding sprints that have 
            sharpened my leadership skills and proven my ability to deliver winning solutions under pressure.
          </p>
        </div>

        <div className="space-y-6 sm:space-y-8">
          {hackathons.map((hackathon, index) => (
            <motion.div
              key={hackathon.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="flex gap-3 sm:gap-5 items-start"
            >
              {/* Image */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl overflow-hidden flex-shrink-0 bg-[var(--border)] shadow-md">
                <Image
                  src={hackathon.image}
                  alt={hackathon.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                  <span className="text-xs sm:text-sm text-[var(--primary)] font-medium">{hackathon.date}</span>
                  <span className="inline-flex items-center text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded-full font-medium">
                    <Trophy className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                    {hackathon.achievement}
                  </span>
                  <span className="inline-flex items-center text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 bg-blue-500/20 text-blue-600 dark:text-blue-400 rounded-full font-medium">
                    <Users className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-0.5 sm:mr-1" />
                    {hackathon.role}
                  </span>
                </div>
                <h3 className="font-semibold text-[var(--foreground)] text-base sm:text-lg mb-0.5">{hackathon.name}</h3>
                <p className="text-xs sm:text-sm text-[var(--primary)] mb-2">{hackathon.venue}</p>
                <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed mb-3 line-clamp-3 sm:line-clamp-none">
                  {hackathon.description}
                </p>
                
                {hackathon.links && (
                  <div className="flex gap-2 sm:gap-3">
                    {hackathon.links.github && (
                      <a
                        href={hackathon.links.github}
                        className="inline-flex items-center text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 bg-[var(--foreground)] text-[var(--background)] rounded-lg hover:opacity-80 transition-opacity"
                      >
                        <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                        Github
                      </a>
                    )}
                    {hackathon.links.demo && (
                      <a
                        href={hackathon.links.demo}
                        className="inline-flex items-center text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 bg-[var(--foreground)] text-[var(--background)] rounded-lg hover:opacity-80 transition-opacity"
                      >
                        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1 sm:mr-1.5" />
                        Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
