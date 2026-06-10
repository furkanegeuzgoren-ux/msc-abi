"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ChevronRight, Users, TrendingUp, Clock } from "lucide-react";

const stats = [
  { icon: Users, value: "500+", label: "Danışan", delay: 0.8 },
  { icon: TrendingUp, value: "%96", label: "Başarı Oranı", delay: 1.0 },
  { icon: Clock, value: "7/24", label: "Takip", delay: 1.2 },
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 8,
  duration: 8 + Math.random() * 8,
  size: Math.random() * 3 + 1,
}));

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });
  const parallaxX = useTransform(springX, [-1, 1], [-15, 15]);
  const parallaxY = useTransform(springY, [-1, 1], [-10, 10]);

  const [mouseGlow, setMouseGlow] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / innerHeight - 0.5) * 2);
      setMouseGlow({
        x: (e.clientX / innerWidth) * 100,
        y: (e.clientY / innerHeight) * 100,
      });
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [mouseX, mouseY]);

  const scrollToServices = () => {
    document.querySelector("#hizmetler")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Mouse glow effect */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mouseGlow.x}% ${mouseGlow.y}%, rgba(225,6,0,0.06) 0%, transparent 60%)`,
        }}
      />

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0A0A0A]" />

      {/* Left cinematic red glow */}
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.3) 0%, transparent 70%)" }}
      />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A0A0A] to-transparent z-20" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              bottom: "-10px",
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Diagonal red accent line */}
      <div
        className="absolute top-0 right-1/3 w-[1px] h-full opacity-20 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #E10600 30%, #E10600 70%, transparent)" }}
      />

      {/* Main content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left content */}
          <div>
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div
                className="w-8 h-[2px] bg-[#E10600]"
                style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }}
              />
              <span className="section-tag">Premium Online Koçluk</span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-heading text-6xl md:text-7xl lg:text-8xl xl:text-[6rem] leading-none text-white mb-6"
            >
              VÜCUDUNUN
              <br />
              <span className="relative inline-block">
                <span className="text-red-gradient">EN GÜÇLÜ</span>
              </span>
              <br />
              <span>HÂLİNE</span>
              <br />
              ULAŞ
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="text-[#999999] text-base md:text-lg leading-relaxed mb-8 max-w-lg"
            >
              Kişiye Özel Antrenman ve Beslenme Programları ile fiziksel dönüşümünü başlat.
              <span className="text-white"> Bilimsel yaklaşım, gerçek sonuçlar.</span>
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={scrollToContact}
                className="btn-glow flex items-center gap-2 px-8 py-4 text-white text-sm font-semibold tracking-widest uppercase rounded-sm"
              >
                Hemen Başvur
                <ChevronRight size={16} />
              </button>
              <button
                onClick={scrollToServices}
                className="group flex items-center gap-2 px-8 py-4 text-white text-sm font-semibold tracking-widest uppercase rounded-sm border border-white/15 hover:border-[#E10600]/50 hover:bg-[#E10600]/5 transition-all duration-300"
              >
                Programları İncele
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Stats row — mobile */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex gap-8 mt-10 lg:hidden"
            >
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-heading text-[#E10600]">{s.value}</div>
                  <div className="text-xs text-[#999999] tracking-widest uppercase mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual — stat cards + image placeholder with red light effect */}
          <div className="relative hidden lg:flex items-center justify-center">
            {/* Parallax image container */}
            <motion.div
              style={{ x: parallaxX, y: parallaxY }}
              className="relative w-full max-w-md"
            >
              {/* Cinematic image backdrop */}
              <div className="relative aspect-[3/4] rounded-sm overflow-hidden">
                {/* Red cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E10600]/20 via-transparent to-black/80 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />

                {/* Placeholder — silhouette effect */}
                <div
                  className="w-full h-full"
                  style={{
                    background: "linear-gradient(160deg, #1A1A1A 0%, #0D0D0D 40%, #111 100%)",
                  }}
                >
                  {/* Abstract athlete silhouette shape */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-48 h-80 opacity-20"
                      style={{
                        background: "radial-gradient(ellipse at 50% 40%, rgba(225,6,0,0.4) 0%, transparent 70%)",
                        filter: "blur(20px)",
                      }}
                    />
                  </div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-20">
                    <div
                      className="w-24 h-24 rounded-full border-2 border-[#E10600]/30 flex items-center justify-center"
                      style={{ boxShadow: "0 0 30px rgba(225,6,0,0.3)" }}
                    >
                      <div
                        className="text-4xl font-heading text-[#E10600]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        MSP
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-[#999999] tracking-[0.3em] uppercase">Elite</div>
                      <div
                        className="text-2xl text-white tracking-widest"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        Coaching
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glowing border accent */}
              <div
                className="absolute inset-0 rounded-sm pointer-events-none"
                style={{ boxShadow: "inset 0 0 0 1px rgba(225,6,0,0.2), 0 0 60px rgba(225,6,0,0.08)" }}
              />

              {/* Red vertical accent */}
              <div
                className="absolute left-0 top-1/4 bottom-1/4 w-[2px] bg-[#E10600] rounded-full"
                style={{ boxShadow: "0 0 20px rgba(225,6,0,0.8)" }}
              />
            </motion.div>

            {/* Floating stat cards */}
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: i % 2 === 0 ? 30 : -30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: stat.delay, duration: 0.6 }}
                style={{
                  animationDelay: `${i * 0.5}s`,
                  top: i === 0 ? "10%" : i === 1 ? "42%" : "72%",
                  right: i === 1 ? "auto" : "-40px",
                  left: i === 1 ? "-40px" : "auto",
                }}
                className="absolute glass-card-red rounded-sm px-5 py-3 flex items-center gap-3 animate-float"
              >
                <div
                  className="w-8 h-8 rounded-full bg-[#E10600]/15 flex items-center justify-center flex-shrink-0"
                  style={{ boxShadow: "0 0 12px rgba(225,6,0,0.3)" }}
                >
                  <stat.icon size={14} className="text-[#E10600]" />
                </div>
                <div>
                  <div
                    className="text-xl text-white leading-none"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-[#999999] tracking-widest uppercase mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#999999] hover:text-white transition-colors"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Keşfet</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={16} className="text-[#E10600]" />
        </motion.div>
      </motion.button>

      {/* Marquee ticker */}
      <div className="absolute bottom-0 left-0 right-0 h-10 overflow-hidden z-20 border-t border-white/5">
        <div className="flex h-full items-center">
          <div className="marquee-track">
            {Array.from({ length: 12 }, (_, i) => (
              <span key={i} className="flex items-center gap-6 mx-6">
                <span
                  className="text-[10px] tracking-[0.3em] text-[#999999] uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.65rem" }}
                >
                  Personal Training
                </span>
                <span className="text-[#E10600] text-xs">★</span>
                <span
                  className="text-[10px] tracking-[0.3em] text-[#999999] uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.65rem" }}
                >
                  Beslenme Koçluğu
                </span>
                <span className="text-[#E10600] text-xs">★</span>
                <span
                  className="text-[10px] tracking-[0.3em] text-[#999999] uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.65rem" }}
                >
                  Tip 1 Diyabet Uzmanı
                </span>
                <span className="text-[#E10600] text-xs">★</span>
                <span
                  className="text-[10px] tracking-[0.3em] text-[#999999] uppercase"
                  style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "0.65rem" }}
                >
                  Atletik Performans
                </span>
                <span className="text-[#E10600] text-xs">★</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
