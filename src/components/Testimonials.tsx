"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Swift Zone has been instrumental in meeting our manpower requirements for multiple construction projects. Their ability to deploy skilled workers within 24 hours is exceptional.",
    author: "Ahmed Al Maktoum",
    role: "Project Director",
    company: "Al Ghurair Construction",
    rating: 5,
  },
  {
    quote:
      "We rely on Swift Zone for all our marine repair staffing needs. Their workers are well-trained, safety-conscious, and always deliver on time. A true partner.",
    author: "James Mitchell",
    role: "Operations Manager",
    company: "Drydock World Dubai",
    rating: 5,
  },
  {
    quote:
      "The flexibility Swift Zone offers in scaling workforce up or down based on project demands is unmatched. They understand the construction industry inside out.",
    author: "Saeed Al Falasi",
    role: "CEO",
    company: "Falasi Engineering",
    rating: 5,
  },
  {
    quote:
      "Professional, responsive and reliable. Swift Zone handles all compliance and documentation, saving us countless hours of administrative work.",
    author: "Priya Sharma",
    role: "HR Director",
    company: "Emaar Properties",
    rating: 5,
  },
  {
    quote:
      "From general labour to specialized technicians, Swift Zone consistently provides quality workforce that matches our requirements perfectly.",
    author: "Mohammed Al Kamali",
    role: "Facility Manager",
    company: "ADNOC Distribution",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-primary text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4">
            Trusted by Industry Leaders
          </h2>
        </motion.div>

        {/* Auto-scroll Carousel */}
        <div className="relative overflow-hidden">
          <motion.div
            animate={{
              x: ["0%", "-50%"],
            }}
            transition={{
              x: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              },
            }}
            className="flex gap-6 w-max"
          >
            {[...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                className="w-[380px] lg:w-[420px] shrink-0"
              >
                <div className="h-full glass rounded-2xl p-8 border border-white/40 hover:shadow-xl hover:shadow-primary/5 transition-shadow duration-500">
                  <Quote className="w-8 h-8 text-accent-gold/40 mb-4" />
                  <p className="text-text/80 text-[15px] leading-relaxed mb-6 line-clamp-4">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-accent-gold text-accent-gold"
                      />
                    ))}
                  </div>
                  <div className="border-t border-border pt-4">
                    <p className="font-heading font-bold text-primary text-sm">
                      {t.author}
                    </p>
                    <p className="text-muted text-xs">{t.role}</p>
                    <p className="text-accent-gold text-xs font-medium mt-1">
                      {t.company}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Gradient Fades */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
}
