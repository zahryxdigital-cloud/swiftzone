"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HardHat, Ship, Wrench, Cog, Factory, Building } from "lucide-react";

const services = [
  {
    icon: HardHat,
    title: "Construction Manpower",
    desc: "Skilled labourers, carpenters, steel fixers, masons and equipment operators for all construction phases.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb50c1cac?q=80&w=600&auto=format&fit=crop",
    size: "lg",
  },
  {
    icon: Ship,
    title: "Marine Repair Workforce",
    desc: "Certified welders, fitters, riggers and marine technicians for ship repair and offshore projects.",
    image:
      "https://images.unsplash.com/photo-1590859808308-3d2d9c515b1a?q=80&w=600&auto=format&fit=crop",
    size: "sm",
  },
  {
    icon: Wrench,
    title: "Workshop Staffing",
    desc: "Experienced machinists, fabricators, mechanics and technicians for workshop operations.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=600&auto=format&fit=crop",
    size: "sm",
  },
  {
    icon: Cog,
    title: "Maintenance Teams",
    desc: "Multi-trade maintenance crews for ongoing facility and equipment upkeep.",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=600&auto=format&fit=crop",
    size: "sm",
  },
  {
    icon: Factory,
    title: "Industrial Labour Supply",
    desc: "General labour, helpers and semi-skilled workers for industrial and warehouse operations.",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?q=80&w=600&auto=format&fit=crop",
    size: "sm",
  },
  {
    icon: Building,
    title: "Facility Management Support",
    desc: "HVAC technicians, electricians, plumbers and multi-skilled technicians for FM operations.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
    size: "sm",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="section-padding bg-surface relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="container-premium relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
            Our Services
          </span>
          <h2 className="font-heading font-bold text-primary text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4">
            Comprehensive Workforce Solutions
          </h2>
          <p className="text-muted text-lg mt-4 leading-relaxed">
            End-to-end manpower supply services tailored to the demanding
            requirements of UAE construction, marine and industrial sectors.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative rounded-2xl overflow-hidden cursor-default ${
                  service.size === "lg" ? "md:col-span-2 md:row-span-1" : ""
                }`}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/30 transition-opacity duration-500" />
                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent-gold/10 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 lg:p-10 min-h-[320px] flex flex-col justify-end">
                  <div className="w-12 h-12 rounded-xl bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center mb-4 group-hover:bg-accent-gold/20 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-accent-gold" />
                  </div>
                  <h3 className="font-heading font-bold text-white text-xl lg:text-2xl mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/70 text-sm lg:text-base leading-relaxed">
                    {service.desc}
                  </p>
                  {/* Bottom accent line */}
                  <div className="mt-6 w-12 h-0.5 bg-accent-gold/50 group-hover:w-full transition-all duration-700" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
