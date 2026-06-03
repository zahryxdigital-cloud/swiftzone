"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  Ship,
  Factory,
  Cog,
  Road,
  Fuel,
} from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Construction",
    desc: "Residential, commercial and infrastructure construction projects requiring skilled manpower at every level.",
    image:
      "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: Ship,
    title: "Marine",
    desc: "Ship repair, offshore platform maintenance and marine engineering projects across UAE ports.",
    image:
      "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: Factory,
    title: "Industrial",
    desc: "Manufacturing plants, warehouses and industrial facilities requiring semi-skilled and skilled workers.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: Cog,
    title: "Maintenance",
    desc: "Ongoing facility maintenance, MEP services and building management for commercial and residential properties.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: Road,
    title: "Infrastructure",
    desc: "Roads, bridges, utilities and civil infrastructure projects requiring specialized construction workforce.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb50c1cac?q=80&w=600&auto=format&fit=crop",
  },
  {
    icon: Fuel,
    title: "Oil & Gas",
    desc: "Upstream and downstream oil & gas projects with certified and safety-trained personnel.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Industries() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="industries" ref={ref} className="section-padding bg-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-30" />
      <div className="absolute top-1/2 -translate-y-1/2 -left-32 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 -translate-y-1/2 -right-32 w-96 h-96 bg-accent-gold/5 rounded-full blur-[120px]" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
            Industries
          </span>
          <h2 className="font-heading font-bold text-white text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4">
            Sectors We Serve
          </h2>
          <p className="text-white/60 text-lg mt-4 leading-relaxed">
            From construction sites to marine yards, we deliver workforce
            solutions across the UAE&apos;s most demanding industries.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl overflow-hidden cursor-default"
              >
                <div className="absolute inset-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${industry.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/40 transition-opacity duration-500" />
                </div>

                <div className="relative z-10 p-8 min-h-[300px] flex flex-col justify-end">
                  <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent-gold" />
                  </div>
                  <h3 className="font-heading font-bold text-white text-xl mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {industry.desc}
                  </p>
                  <div className="mt-4 w-0 h-0.5 bg-accent-gold group-hover:w-full transition-all duration-700" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
