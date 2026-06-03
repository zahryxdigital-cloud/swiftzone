"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, BadgeCheck, Zap, Building2 } from "lucide-react";

const trusts = [
  { icon: MapPin, label: "UAE Coverage", desc: "All Emirates" },
  { icon: BadgeCheck, label: "Licensed Workforce", desc: "100% Compliant" },
  { icon: Zap, label: "Rapid Deployment", desc: "Within 24 Hours" },
  { icon: Building2, label: "Industry Specialists", desc: "Multi-Sector" },
];

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="relative bg-primary border-y border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
          {trusts.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center gap-4 px-6 lg:px-10 py-8 lg:py-10 group"
              >
                <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-accent-gold/10 flex items-center justify-center shrink-0 group-hover:bg-accent-gold/20 transition-colors duration-500">
                  <Icon className="w-6 h-6 lg:w-7 lg:h-7 text-accent-gold" />
                </div>
                <div>
                  <p className="font-heading font-bold text-white text-sm lg:text-base">
                    {item.label}
                  </p>
                  <p className="text-white/50 text-xs lg:text-sm">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
