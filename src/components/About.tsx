"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Building2, Layers, Target } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Workers" },
  { icon: Building2, value: "100+", label: "Projects" },
  { icon: Layers, value: "5+", label: "Industries" },
  { icon: Target, value: "98%", label: "Retention" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container-premium">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1920&auto=format&fit=crop')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-primary rounded-2xl p-6 shadow-2xl shadow-primary/30 border border-white/10"
            >
              <p className="font-heading font-black text-accent-gold text-3xl">
                10+
              </p>
              <p className="text-white/70 text-sm">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
                About Us
              </span>
              <h2 className="font-heading font-bold text-primary text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4 mb-6">
                Your Trusted Workforce Partner in the UAE
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4 text-muted leading-relaxed text-[17px]"
            >
              <p>
                Swift Zone Facilities Management Services is a premier manpower
                supply and workforce solutions provider based in the UAE.
              </p>
              <p>
                We specialize in delivering skilled, semi-skilled and specialized
                workforce for construction, marine repair, workshop operations,
                and industrial maintenance projects across the region.
              </p>
              <p>
                With a proven track record of deploying over 500 workers across
                100+ projects, we are the trusted partner for contractors,
                EPC companies, and facility managers seeking reliable workforce
                support.
              </p>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 gap-4 mt-10"
            >
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.4 + i * 0.1,
                    }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-surface"
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent-gold/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-accent-gold" />
                    </div>
                    <div>
                      <p className="font-heading font-black text-primary text-lg">
                        {stat.value}
                      </p>
                      <p className="text-muted text-xs">{stat.label}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
