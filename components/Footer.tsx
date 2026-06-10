"use client";

import { motion } from "framer-motion";
import { Instagram, MessageCircle, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-[#080808] border-t border-white/5 overflow-hidden">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/20 to-transparent" />

      {/* Background subtle glow */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[600px] h-40 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom, rgba(225,6,0,0.04) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Logo + desc */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-1 h-8 bg-[#E10600]"
                style={{ boxShadow: "0 0 8px rgba(225,6,0,0.7)" }}
              />
              <div>
                <div
                  className="text-2xl text-white tracking-widest leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  M. SUCU
                </div>
                <div className="text-[9px] tracking-[0.4em] text-[#999999] uppercase -mt-0.5">
                  PERFORMANCE
                </div>
              </div>
            </div>
            <p className="text-[#999999] text-sm leading-relaxed max-w-xs">
              Online personal trainer, beslenme uzmanı ve atletik performans koçu.
              Bilimsel yaklaşım, gerçek sonuçlar.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-white text-sm tracking-[0.2em] uppercase mb-5"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
            >
              Hızlı Erişim
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Ana Sayfa", href: "#hero" },
                { label: "Hizmetler", href: "#hizmetler" },
                { label: "Dönüşümler", href: "#donusumler" },
                { label: "Paketler", href: "#paketler" },
                { label: "Hakkımda", href: "#hakkimda" },
                { label: "İletişim", href: "#iletisim" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() =>
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="animated-underline text-[#999999] hover:text-white text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / contact */}
          <div>
            <h4
              className="text-white text-sm tracking-[0.2em] uppercase mb-5"
              style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500 }}
            >
              Bağlantı
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/905xxxxxxxxx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors group"
              >
                <MessageCircle size={15} className="group-hover:text-[#25D366] transition-colors" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a
                href="https://instagram.com/msucuperformance"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors group"
              >
                <Instagram size={15} className="group-hover:text-pink-400 transition-colors" />
                <span className="text-sm">@msucuperformance</span>
              </a>
              <a
                href="mailto:info@msucuperformance.com"
                className="flex items-center gap-3 text-[#999999] hover:text-white transition-colors group"
              >
                <Mail size={15} className="group-hover:text-[#E10600] transition-colors" />
                <span className="text-sm">info@msucuperformance.com</span>
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {[
                { Icon: MessageCircle, href: "https://wa.me/905xxxxxxxxx", color: "#25D366" },
                { Icon: Instagram, href: "https://instagram.com/msucuperformance", color: "#E1306C" },
                { Icon: Mail, href: "mailto:info@msucuperformance.com", color: "#E10600" },
              ].map(({ Icon, href, color }, i) => (
                <a
                  key={i}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass-card rounded-sm flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  style={{ transition: "all 0.3s ease" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = color + "40";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "";
                  }}
                >
                  <Icon size={16} style={{ color }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-[#999999] text-xs tracking-widest text-center md:text-left">
            © 2026 M. SUCU PERFORMANCE — Tüm Hakları Saklıdır.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-[10px] text-[#999999]/50 tracking-widest uppercase">
              Premium Fitness Coaching
            </span>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 glass-card rounded-sm flex items-center justify-center hover:border-[#E10600]/40 hover:bg-[#E10600]/5 transition-all duration-300 group"
              aria-label="Yukarı çık"
            >
              <ArrowUp size={14} className="text-[#999999] group-hover:text-[#E10600] transition-colors" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
