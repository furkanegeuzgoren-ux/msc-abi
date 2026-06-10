"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Dönüşümler", href: "#donusumler" },
  { label: "Paketler", href: "#paketler" },
  { label: "Hakkımda", href: "#hakkimda" },
  { label: "İletişim", href: "#iletisim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo("#hero")}
              className="flex items-center gap-2 group"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-1 h-8 bg-[#E10600] group-hover:h-10 transition-all duration-300"
                  style={{ boxShadow: "0 0 8px rgba(225,6,0,0.7)" }}
                />
                <div>
                  <div
                    className="text-xl md:text-2xl text-white tracking-widest leading-none"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    M. SUCU
                  </div>
                  <div className="text-[9px] tracking-[0.4em] text-[#999999] uppercase -mt-0.5">
                    PERFORMANCE
                  </div>
                </div>
              </div>
            </button>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="animated-underline text-sm text-[#999999] hover:text-white tracking-widest uppercase transition-colors duration-300"
                  style={{ fontSize: "0.72rem", letterSpacing: "0.12em" }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* CTA button */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => scrollTo("#iletisim")}
                className="btn-glow px-5 py-2.5 text-white text-xs tracking-widest uppercase font-semibold rounded-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Konsültasyon Al
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Scroll indicator line */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/30 to-transparent" />
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[#0A0A0A]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {/* Background glow */}
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(ellipse at center, rgba(225,6,0,0.08) 0%, transparent 70%)" }}
            />

            <div className="relative z-10 flex items-center gap-2 mb-8">
              <div className="w-1 h-8 bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.7)" }} />
              <div>
                <div className="text-3xl text-white tracking-widest" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  M. SUCU
                </div>
                <div className="text-[9px] tracking-[0.4em] text-[#999999] uppercase">PERFORMANCE</div>
              </div>
            </div>

            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 + 0.1 }}
                onClick={() => scrollTo(link.href)}
                className="relative z-10 text-3xl text-white hover:text-[#E10600] transition-colors duration-300 tracking-[0.15em] uppercase"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {link.label}
              </motion.button>
            ))}

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => scrollTo("#iletisim")}
              className="relative z-10 btn-glow mt-4 px-8 py-3 text-white text-sm tracking-widest uppercase font-semibold rounded-sm"
            >
              Konsültasyon Al
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
