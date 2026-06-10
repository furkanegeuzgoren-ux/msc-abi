"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Crown, Zap, Star } from "lucide-react";

const packages = [
  {
    id: "baslangic",
    name: "Başlangıç",
    icon: Zap,
    tagline: "İlk adımını at",
    badge: null,
    featured: false,
    features: [
      "Aylık antrenman planı",
      "Kişiye özel beslenme listesi",
      "Haftalık ölçüm takibi",
      "Form videosu değerlendirmesi",
      "E-posta desteği",
    ],
    cta: "Başla",
  },
  {
    id: "premium",
    name: "Premium",
    icon: Star,
    tagline: "En popüler seçim",
    badge: "EN POPÜLER",
    featured: true,
    features: [
      "Full online koçluk",
      "Detaylı beslenme sistemi",
      "Haftalık form analizleri",
      "Program haftalık güncelleme",
      "WhatsApp anlık destek",
      "Aylık kapsamlı değerlendirme",
      "Supplement önerileri",
      "Motivasyon takibi",
    ],
    cta: "Premium'a Geç",
  },
  {
    id: "vip",
    name: "VIP Koçluk",
    icon: Crown,
    tagline: "Maksimum sonuç",
    badge: null,
    featured: false,
    features: [
      "Full VIP günlük takip",
      "Günlük iletişim ve rehberlik",
      "Maksimum performans sistemi",
      "Supplement rehberliği",
      "Özel stratejik planlama",
      "Öncelikli 7/24 destek",
      "Kapsamlı analiz raporları",
      "Kişiye özel periodizasyon",
      "Tip 1 Diyabet desteği",
    ],
    cta: "VIP Ol",
  },
];

export default function Packages() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="paketler" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0D0D0D]" />

      {/* Top/bottom accents */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/30 to-transparent" />

      {/* Background glow */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.08) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
            <span className="section-tag">Paketler</span>
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none"
          >
            PROGRAMLAR &amp;
            <br />
            <span className="text-red-gradient">FİYATLANDIRMA</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-[#999999] mt-4"
          >
            Hedefine ve bütçene uygun paketi seç. Fiyat bilgisi için iletişime geçebilirsin.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} inView={inView} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-[#999999] text-sm mt-10"
        >
          Tüm paketler kişiye özel olarak hazırlanır. Detaylı bilgi için{" "}
          <button
            onClick={() => document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" })}
            className="text-[#E10600] hover:underline"
          >
            iletişime geç
          </button>
          .
        </motion.p>
      </div>
    </section>
  );
}

function PackageCard({
  pkg,
  index,
  inView,
}: {
  pkg: (typeof packages)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.12, duration: 0.7 }}
      className={`relative rounded-sm overflow-hidden flex flex-col ${
        pkg.featured
          ? "ring-1 ring-[#E10600]/40"
          : "ring-1 ring-white/5"
      }`}
      style={
        pkg.featured
          ? { boxShadow: "0 0 60px rgba(225,6,0,0.15), 0 0 0 1px rgba(225,6,0,0.3)" }
          : {}
      }
    >
      {/* Background */}
      <div
        className={`absolute inset-0 ${
          pkg.featured
            ? "bg-gradient-to-b from-[#1A0A0A] to-[#0A0A0A]"
            : "bg-[#111111]"
        }`}
      />

      {/* Featured glow */}
      {pkg.featured && (
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(225,6,0,0.15) 0%, transparent 70%)" }}
        />
      )}

      {/* Badge */}
      {pkg.badge && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-px">
          <div
            className="bg-[#E10600] px-4 py-1 text-[10px] font-bold tracking-[0.2em] text-white uppercase"
            style={{ boxShadow: "0 0 20px rgba(225,6,0,0.6)" }}
          >
            {pkg.badge}
          </div>
        </div>
      )}

      <div className="relative z-10 p-8 flex flex-col flex-1">
        {/* Icon + Name */}
        <div className="mb-6">
          <div
            className={`w-12 h-12 rounded-sm flex items-center justify-center mb-4 ${
              pkg.featured
                ? "bg-[#E10600]/15 border border-[#E10600]/30"
                : "bg-white/5 border border-white/5"
            }`}
          >
            <pkg.icon
              size={20}
              className={pkg.featured ? "text-[#E10600]" : "text-[#999999]"}
            />
          </div>
          <h3
            className="text-2xl text-white mb-1"
            style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
          >
            {pkg.name}
          </h3>
          <p className="text-[#999999] text-xs tracking-widest uppercase">{pkg.tagline}</p>
        </div>

        {/* Divider */}
        <div
          className={`h-[1px] mb-6 ${
            pkg.featured
              ? "bg-gradient-to-r from-transparent via-[#E10600]/40 to-transparent"
              : "bg-white/5"
          }`}
        />

        {/* Features */}
        <ul className="space-y-3 mb-8 flex-1">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  pkg.featured ? "bg-[#E10600]/20" : "bg-white/5"
                }`}
              >
                <Check
                  size={9}
                  className={pkg.featured ? "text-[#E10600]" : "text-[#999999]"}
                />
              </div>
              <span className="text-[#999999] text-sm leading-relaxed group-hover:text-white">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => document.querySelector("#iletisim")?.scrollIntoView({ behavior: "smooth" })}
          className={`w-full py-3.5 text-sm font-semibold tracking-widest uppercase rounded-sm transition-all duration-300 ${
            pkg.featured
              ? "btn-glow text-white"
              : "border border-white/10 text-white hover:border-[#E10600]/40 hover:bg-[#E10600]/5"
          }`}
        >
          {pkg.cta}
        </button>
      </div>
    </motion.div>
  );
}
