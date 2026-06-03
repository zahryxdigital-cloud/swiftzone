"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Search,
  Users,
  FileCheck,
  Truck,
  LineChart,
  HeadphonesIcon,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Requirement Analysis",
    desc: "We assess your project scope, timeline and skill requirements to create a tailored staffing plan.",
  },
  {
    icon: Users,
    title: "Workforce Selection",
    desc: "Our recruitment team identifies and vets the best-matched candidates from our extensive database.",
  },
  {
    icon: FileCheck,
    title: "Compliance Verification",
    desc: "All workers undergo thorough documentation, medical and safety compliance checks per UAE regulations.",
  },
  {
    icon: Truck,
    title: "Deployment",
    desc: "Workers are mobilized and deployed to your site with full logistics coordination and briefing.",
  },
  {
    icon: LineChart,
    title: "Project Monitoring",
    desc: "Regular performance reviews, attendance tracking and quality assurance throughout the engagement.",
  },
  {
    icon: HeadphonesIcon,
    title: "Ongoing Support",
    desc: "Dedicated support team available 24/7 to handle any workforce-related requirements or contingencies.",
  },
];

export default function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/[0.02] to-transparent pointer-events-none" />

      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
            How It Works
          </span>
          <h2 className="font-heading font-bold text-primary text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4">
            Our Deployment Process
          </h2>
          <p className="text-muted text-lg mt-4 leading-relaxed">
            A streamlined, proven process from requirement analysis to ongoing
            project support.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden lg:block absolute top-[72px] left-[60px] right-[60px] h-[2px] bg-gradient-to-r from-accent-gold/10 via-accent-gold/40 to-accent-gold/10">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-full bg-accent-gold origin-left"
              style={{ transformOrigin: "left" }}
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative text-center lg:text-left"
                >
                  {/* Number & Icon */}
                  <div className="relative inline-flex mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center relative z-10 shadow-xl shadow-primary/20">
                      <Icon className="w-7 h-7 text-accent-gold" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent-gold text-primary font-heading font-black text-xs flex items-center justify-center z-20">
                      {i + 1}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-primary text-lg mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted text-[15px] leading-relaxed">
                    {step.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
