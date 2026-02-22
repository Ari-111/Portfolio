"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  FileText,
  Code,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Sun,
  Moon,
  Calendar,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import ResumeModal from "./ResumeModal";

// Pinterest icon component
const PinterestIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
  </svg>
);

const dockItems = [
  { icon: Home, href: "#", label: "Home" },
  { icon: FileText, label: "Resume", isResume: true },
  { icon: Code, href: "#projects", label: "Projects" },
  { divider: true },
  { icon: Github, href: "https://github.com/Ari-111", label: "GitHub", external: true },
  { icon: Linkedin, href: "https://linkedin.com/in/airxashish", label: "LinkedIn", external: true },
  { icon: Twitter, href: "https://x.com/airxashish", label: "X", external: true },
  { icon: PinterestIcon, href: "https://pin.it/7z3gYIlPS", label: "Pinterest", external: true },
  { icon: Mail, href: "mailto:ashishkmr8800@gmail.com", label: "Email" },
];

export default function FloatingDock() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="flex items-center gap-0.5 sm:gap-1 px-2 sm:px-4 py-2 sm:py-3 bg-[var(--card)]/80 backdrop-blur-xl border border-[var(--border)] rounded-full shadow-xl shadow-black/10 max-w-[95vw] overflow-x-auto">
            {dockItems.map((item, index) => {
              if (item.divider) {
                return (
                  <div
                    key={`divider-${index}`}
                    className="w-px h-5 sm:h-6 bg-[var(--border)] mx-1 sm:mx-2 hidden sm:block"
                  />
                );
              }

              const Icon = item.icon!;

              // Resume button
              if (item.isResume) {
                return (
                  <motion.button
                    key={item.label}
                    onClick={() => setIsResumeOpen(true)}
                    whileHover={{ scale: 1.2, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group p-1.5 sm:p-2.5 rounded-full hover:bg-[var(--border)] transition-colors flex-shrink-0"
                    title={item.label}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors" />
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[var(--foreground)] text-[var(--background)] text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
                      {item.label}
                    </span>
                  </motion.button>
                );
              }

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  whileHover={{ scale: 1.2, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group p-1.5 sm:p-2.5 rounded-full hover:bg-[var(--border)] transition-colors flex-shrink-0"
                  title={item.label}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors" />
                  
                  {/* Tooltip */}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[var(--foreground)] text-[var(--background)] text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
                    {item.label}
                  </span>
                </motion.a>
              );
            })}

            {/* Book Call & Theme toggle */}
            <div className="w-px h-5 sm:h-6 bg-[var(--border)] mx-1 sm:mx-2 hidden sm:block" />
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="relative group p-1.5 sm:p-2.5 rounded-full hover:bg-[var(--border)] transition-colors flex-shrink-0"
              title="Book a Call"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--muted)] group-hover:text-[var(--primary)] transition-colors" />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[var(--foreground)] text-[var(--background)] text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden sm:block">
                Book a Call
              </span>
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="p-1.5 sm:p-2.5 rounded-full hover:bg-[var(--border)] transition-colors flex-shrink-0"
              title="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--muted)]" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--muted)]" />
              )}
            </motion.button>
          </div>
        </motion.div>
      )}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </AnimatePresence>
  );
}
