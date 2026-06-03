"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-xl shadow-2xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-accent-gold rounded-lg flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
              <span className="text-primary font-heading font-black text-lg lg:text-xl">
                SZ
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="font-heading font-bold text-white text-sm lg:text-base leading-tight">
                Swift Zone
              </p>
              <p className="text-[10px] lg:text-xs text-white/60 tracking-widest uppercase">
                Facilities Management
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors duration-300 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-accent-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </a>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+971XXXXXXXXX"
              className="hidden md:flex items-center gap-2 text-white/80 hover:text-accent-gold transition-colors duration-300"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+971 XX XXX XXXX</span>
            </a>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-accent-gold text-primary font-heading font-bold text-xs tracking-wider uppercase rounded-lg transition-all duration-500 hover:bg-accent-gold-light hover:shadow-lg hover:shadow-accent-gold/25"
            >
              Book Consultation
            </a>
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-primary/98 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-white/80 hover:text-accent-gold font-heading font-semibold text-lg transition-colors border-b border-white/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="tel:+971XXXXXXXXX"
                className="flex items-center gap-3 py-3 text-white/80 hover:text-accent-gold font-medium transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>+971 XX XXX XXXX</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 flex items-center justify-center px-6 py-4 bg-accent-gold text-primary font-heading font-bold text-sm tracking-wider uppercase rounded-lg"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
