"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Send, Check, AlertCircle, Loader2 } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+971 XX XXX XXXX",
    href: "tel:+971XXXXXXXXX",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@swiftzone-fm.com",
    href: "mailto:info@swiftzone-fm.com",
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: "Dubai, United Arab Emirates",
    href: "#",
  },
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      service: (form.elements.namedItem("service") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error ?? "Something went wrong");
      }

      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to send. Please try again."
      );
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent-gold to-primary" />

      <div className="container-premium">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="text-accent-gold font-heading font-bold text-sm tracking-[0.2em] uppercase">
            Contact
          </span>
          <h2 className="font-heading font-bold text-primary text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight mt-4">
            Get in Touch
          </h2>
          <p className="text-muted text-lg mt-4">
            Ready to discuss your workforce requirements? Reach out to our team.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Contact Info & Map */}
          <div>
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={info.label}
                    href={info.href}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-center gap-5 p-5 rounded-xl bg-surface hover:bg-accent-gold/5 transition-colors duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shrink-0 group-hover:bg-accent-gold transition-colors duration-500">
                      <Icon className="w-6 h-6 text-accent-gold group-hover:text-primary transition-colors duration-500" />
                    </div>
                    <div>
                      <p className="text-muted text-xs font-medium uppercase tracking-wider">
                        {info.label}
                      </p>
                      <p className="font-heading font-semibold text-primary text-base">
                        {info.value}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Map Embed */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl overflow-hidden border border-border h-[250px]"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462560.6831090694!2d54.89770385!3d25.07501275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084293152!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Swift Zone Location"
              />
            </motion.div>
          </div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 lg:p-10 border border-border/80 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-primary mb-2">
                    Full Name <span className="text-accent-gold">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-text placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold transition-all duration-300 text-[15px]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-company" className="block text-sm font-medium text-primary mb-2">
                    Company
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    placeholder="Your company"
                    className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-text placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold transition-all duration-300 text-[15px]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-primary mb-2">
                    Email <span className="text-accent-gold">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-text placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold transition-all duration-300 text-[15px]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-primary mb-2">
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+971 XX XXX XXXX"
                    className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-text placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold transition-all duration-300 text-[15px]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-service" className="block text-sm font-medium text-primary mb-2">
                  Service Required <span className="text-accent-gold">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-text focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold transition-all duration-300 text-[15px]"
                >
                  <option value="">Select a service...</option>
                  <option>Construction Manpower</option>
                  <option>Marine Repair Workforce</option>
                  <option>Workshop Staffing</option>
                  <option>Maintenance Teams</option>
                  <option>Industrial Labour Supply</option>
                  <option>Facility Management Support</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-primary mb-2">
                  Message <span className="text-accent-gold">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your workforce requirements..."
                  className="w-full px-4 py-3.5 rounded-xl border border-border bg-white text-text placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-accent-gold/30 focus:border-accent-gold transition-all duration-300 text-[15px] resize-none"
                />
              </div>

              {/* Error message */}
              {status === "error" && (
                <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-heading font-bold text-sm tracking-wider uppercase transition-all duration-500 ${
                  status === "success"
                    ? "bg-success text-white"
                    : status === "loading"
                    ? "bg-primary/70 text-white cursor-not-allowed"
                    : "bg-primary text-white hover:bg-primary-light hover:shadow-xl hover:shadow-primary/25"
                }`}
              >
                {status === "success" ? (
                  <>
                    <Check className="w-5 h-5" />
                    Message Sent Successfully
                  </>
                ) : status === "loading" ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
