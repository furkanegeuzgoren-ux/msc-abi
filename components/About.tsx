"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2, Award, Target, Zap } from "lucide-react";

const specializations = [
  { icon: Target, label: "Kas kütlesi artışı", color: "text-[#E10600]" },
  { icon: Zap, label: "Yağ yakımı & vücut kompozisyonu", color: "text-[#E10600]" },
  { icon: Award, label: "Sporcu beslenmesi", color: "text-[#E10600]" },
  { icon: Target, label: "Atletik performans geliştirme", color: "text-[#E10600]" },
  { icon: CheckCircle2, label: "Tip 1 diyabetli bireylerde performans yönetimi", color: "text-[#E10600]" },
  { icon: CheckCircle2, label: "Kan şekeri yönetimi ve spor planlaması", color: "text-[#E10600]" },
];

const credentials = [
  { value: "500+", label: "Başarılı Danışan" },
  { value: "5+", label: "Yıl Deneyim" },
  { value: "%96", label: "Başarı Oranı" },
  { value: "7/24", label: "Destek" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section id="hakkimda" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-mesh" />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none opacity-50"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image container */}
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <div
                className="w-full h-full"
                style={{ background: "linear-gradient(150deg, #1A1A1A 0%, #111 50%, #0D0D0D 100%)" }}
              />
              {/* Red light from top-left */}
              <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(ellipse at 20% 20%, rgba(225,6,0,0.25) 0%, transparent 60%)" }}
              />
              {/* Content placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">
                <div
                  className="w-32 h-32 rounded-full border border-[#E10600]/30 flex items-center justify-center"
                  style={{ boxShadow: "0 0 40px rgba(225,6,0,0.2)" }}
                >
                  <span
                    className="text-5xl text-[#E10600]"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    MS
                  </span>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl text-white tracking-widest"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    M. SUCU
                  </div>
                  <div className="text-xs text-[#E10600] tracking-[0.3em] uppercase mt-1">
                    Performance Coach
                  </div>
                </div>
              </div>
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0A0A]/40" />
            </div>

            {/* Decorative elements */}
            <div
              className="absolute -top-4 -left-4 w-24 h-24 border border-[#E10600]/20 rounded-sm"
              style={{ boxShadow: "0 0 20px rgba(225,6,0,0.05)" }}
            />
            <div
              className="absolute -bottom-4 -right-4 w-32 h-32 border border-white/5 rounded-sm"
            />

            {/* Red vertical line */}
            <div
              className="absolute -left-6 top-1/4 bottom-1/4 w-[2px] bg-[#E10600]/60 rounded-full"
              style={{ boxShadow: "0 0 12px rgba(225,6,0,0.5)" }}
            />

            {/* Credentials grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -right-6 bottom-16 grid grid-cols-2 gap-2"
            >
              {credentials.map((c) => (
                <div
                  key={c.label}
                  className="glass-card-red rounded-sm px-3 py-2 text-center"
                >
                  <div
                    className="text-lg text-[#E10600] leading-none"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {c.value}
                  </div>
                  <div className="text-[9px] text-[#999999] tracking-widest uppercase mt-0.5 leading-tight">
                    {c.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
              <span className="section-tag">Hakkımda</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none mb-6"
            >
              BİLİMSEL
              <br />
              YAKLAŞIM,
              <br />
              <span className="text-red-gradient">GERÇEK</span>
              <br />
              SONUÇLAR
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="red-line-left mb-8"
            >
              <p className="text-[#999999] leading-relaxed text-base">
                Online personal trainer ve beslenme uzmanı olarak kişiye özel antrenman ve beslenme
                sistemleri hazırlıyorum. Hedefin ister kas kazanımı, ister yağ kaybı, ister
                performans gelişimi olsun;{" "}
                <span className="text-white font-medium">tamamen sana özel strateji</span> oluşturuyorum.
              </p>
            </motion.div>

            {/* Specializations */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="space-y-3 mb-8"
            >
              <p className="text-xs text-[#E10600] tracking-[0.3em] uppercase mb-4">
                Uzmanlık Alanları
              </p>
              {specializations.map((spec, i) => (
                <motion.div
                  key={spec.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3 group"
                >
                  <div
                    className="w-5 h-5 rounded-full bg-[#E10600]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#E10600]/20 transition-colors"
                    style={{ boxShadow: "0 0 8px rgba(225,6,0,0.1)" }}
                  >
                    <spec.icon size={10} className="text-[#E10600]" />
                  </div>
                  <span className="text-[#999999] text-sm group-hover:text-white transition-colors">
                    {spec.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              onClick={() => document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-glow px-8 py-3.5 text-white text-xs font-semibold tracking-widest uppercase rounded-sm"
            >
              Benimle Çalış
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
