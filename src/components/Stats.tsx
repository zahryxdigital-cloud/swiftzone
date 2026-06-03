"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "./CountUp";
import { Users, Building2, Star, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: 500, suffix: "+", label: "Workers Deployed" },
  { icon: Building2, value: 100, suffix: "+", label: "Projects Completed" },
  { icon: Star, value: 98, suffix: "%", label: "Client Satisfaction" },
  { icon: Clock, value: 24, suffix: "/7", label: "Support" },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 overflow-hidden bg-primary">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent-gold/30 to-transparent" />

      {/* Gradient Orbs */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]" />

      <div className="container-premium relative z-10 px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight">
            By the Numbers
          </h2>
          <p className="text-white/60 text-lg mt-4">
            Our track record speaks for itself.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-accent-gold/20 transition-colors duration-500">
                  <Icon className="w-8 h-8 text-accent-gold" />
                </div>
                <p className="font-heading font-black text-white text-4xl md:text-5xl lg:text-6xl mb-2">
                  {isInView ? (
                    <CountUp
                      from={0}
                      to={stat.value}
                      duration={2}
                      delay={i * 0.15}
                    />
                  ) : (
                    "0"
                  )}
                  <span className="text-accent-gold">{stat.suffix}</span>
                </p>
                <p className="text-white/60 text-sm lg:text-base">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
