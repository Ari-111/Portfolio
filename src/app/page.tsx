"use client";

import {
  Hero,
  About,
  Projects,
  Experience,
  Skills,
  Hackathons,
  Contact,
  FloatingDock,
} from "@/components";
import { useTheme } from "@/context/ThemeContext";

export default function Home() {
  const { theme } = useTheme();
  
  return (
    <main className="min-h-screen bg-[var(--background)] relative transition-colors duration-300">
      {/* Grid background */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          backgroundImage: theme === "dark" 
            ? `linear-gradient(to right, rgba(51, 65, 85, 0.3) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(51, 65, 85, 0.3) 1px, transparent 1px)`
            : `linear-gradient(to right, rgba(229, 231, 235, 0.5) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(229, 231, 235, 0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 py-8 sm:py-16 pb-24 sm:pb-32 relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Hackathons />
        <Contact />
      </div>
      <FloatingDock />
    </main>
  );
}
