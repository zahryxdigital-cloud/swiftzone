"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Users,
  Briefcase,
  Zap,
  LayoutGrid,
  Target,
  ShieldCheck,
} from "lucide-react";

const points = [
  {
    icon: Users,
    title: "Reliable Workforce Supply",
    desc: "Consistent and dependable manpower delivery for projects of any scale, ensuring zero downtime in your operations.",
  },
  {
    icon: Briefcase,
    title: "Industry Experience",
    desc: "Deep expertise across construction, marine, industrial, and maintenance sectors with a proven track record of success.",
  },
  {
    icon: Zap,
    title: "Quick Response & Deployment",
    desc: "Rapid mobilization capabilities with the ability to deploy qualified workers within 24 hours across the UAE.",
  },
  {
    icon: LayoutGrid,
    title: "Flexible Staffing Solutions",
    desc: "Tailored workforce solutions for short-term, long-term, peak season, and project-based staffing requirements.",
  },
  {
    icon: Target,
    title: "Client Focused Service",
    desc: "Dedicated account management and regular reporting to ensure complete satisfaction and alignment with your goals.",
  },
  {
    icon: ShieldCheck,
    title: "Full Compliance & Safety",
    desc: "All workers are fully documented, insured and safety-trained to meet UAE labour and site requirements.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent-gold/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
            Why Choose Us
          </span>
          <h2 className="font-heading font-bold text-primary text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4">
            Built for Scale. Driven by Excellence.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {points.map((point, i) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group relative pl-16"
              >
                {/* Icon */}
                <div className="absolute left-0 top-0 w-12 h-12 rounded-xl bg-accent-gold/10 flex items-center justify-center group-hover:bg-accent-gold transition-colors duration-500">
                  <Icon className="w-6 h-6 text-accent-gold group-hover:text-white transition-colors duration-500" />
                </div>
                {/* Number indicator */}
                <span className="absolute -top-1 left-0 text-6xl font-heading font-black text-primary/[0.03] pointer-events-none select-none">
                  0{i + 1}
                </span>
                <h3 className="font-heading font-bold text-primary text-lg mb-2 relative z-10">
                  {point.title}
                </h3>
                <p className="text-muted text-[15px] leading-relaxed relative z-10">
                  {point.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
