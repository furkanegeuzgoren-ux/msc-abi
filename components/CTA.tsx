"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronRight, ArrowRight } from "lucide-react";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="relative py-32 lg:py-40 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, rgba(225,6,0,0.15) 0%, rgba(0,0,0,0) 40%, rgba(225,6,0,0.1) 80%, rgba(0,0,0,0) 100%)",
          backgroundSize: "300% 300%",
        }}
      />

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.8) 100%)" }}
      />

      {/* Animated red orbs */}
      <motion.div
        animate={{ x: [-50, 50, -50], y: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.15) 0%, transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [50, -50, 50], y: [20, -20, 20] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-1/4 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.1) 0%, transparent 70%)" }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top/bottom borders */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/20 to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-12 h-[1px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
          <span className="section-tag">Harekete Geç</span>
          <div className="w-12 h-[1px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="font-heading text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white leading-none mb-6"
        >
          DEĞİŞİM
          <br />
          <span className="text-red-gradient">ŞİMDİ</span>
          <br />
          BAŞLIYOR
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35 }}
          className="text-[#999999] text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto"
        >
          Fiziksel ve mental limitlerini aşmak için ilk adımı at.
          <span className="text-white"> Seni bekleyen potansiyele ulaşmanın zamanı geldi.</span>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <button
            onClick={() => document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" })}
            className="group relative inline-flex items-center gap-3 btn-glow px-10 py-5 text-white text-sm font-semibold tracking-[0.2em] uppercase rounded-sm"
          >
            <span>Hemen Başvur</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16"
        >
          {[
            { value: "500+", label: "Başarılı Danışan" },
            { value: "%96", label: "Başarı Oranı" },
            { value: "5+", label: "Yıl Tecrübe" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-4xl text-[#E10600] mb-1"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-[#999999] tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
