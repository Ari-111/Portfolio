"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Calendar, Clock, Video, ArrowRight, X } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <section id="contact" className="py-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-6 sm:mb-8">
            <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-[var(--foreground)] text-[var(--background)] text-xs sm:text-sm font-medium rounded-full mb-3 sm:mb-4">
              Let&apos;s Connect
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-3 sm:mb-4">
              Book a Free Call With Me
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] max-w-lg mx-auto mb-6 sm:mb-8 px-2">
              Want to discuss a project, collaboration, or just have a chat about AI and tech? 
              Schedule a free 30-minute call at a time that works for you.
            </p>
          </div>

          {/* Booking Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl mx-auto"
          >
            <div className="bg-[var(--card)] rounded-2xl border border-[var(--border)] p-6 md:p-8 shadow-lg">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Video className="w-6 h-6 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)] text-lg mb-1">
                    30-Minute Discovery Call
                  </h3>
                  <p className="text-sm text-[var(--muted)]">
                    Free consultation to discuss your ideas
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
                  <Clock className="w-4 h-4" />
                  <span>30 minutes</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
                  <Calendar className="w-4 h-4" />
                  <span>Available slots from my calendar</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
                  <Video className="w-4 h-4" />
                  <span>Google Meet / Zoom</span>
                </div>
              </div>

              <button
                onClick={() => setIsBookingOpen(true)}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[var(--primary)] text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                View Available Slots
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Alternative contact */}
            <p className="text-center text-sm text-[var(--muted)] mt-6">
              Prefer a quick message?{" "}
              <a 
                href="https://x.com/airxashish" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary)] hover:underline"
              >
                DM me on X
              </a>
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Booking Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsBookingOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-3xl max-h-[90vh] m-4 bg-[var(--card)] rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
              <h3 className="font-semibold text-[var(--foreground)]">Schedule a Call</h3>
              <button
                onClick={() => setIsBookingOpen(false)}
                className="p-2 rounded-full hover:bg-[var(--border)] transition-colors"
              >
                <X className="w-5 h-5 text-[var(--muted)]" />
              </button>
            </div>
            <div className="h-[400px] sm:h-[500px] md:h-[600px]">
              {/* Cal.com embed - Replace YOUR_CAL_USERNAME with your actual Cal.com username */}
              <iframe
                src="https://cal.com/airxashish/30min"
                width="100%"
                height="100%"
                frameBorder="0"
                className="bg-[var(--background)]"
              />
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
