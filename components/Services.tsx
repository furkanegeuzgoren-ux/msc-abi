"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Dumbbell, Utensils, TrendingUp, Flame, Zap,
  MessageCircle, Heart, Activity, BarChart3
} from "lucide-react";

const services = [
  {
    icon: Dumbbell,
    title: "Online Personal Training",
    desc: "Vücuduna ve hedeflerine özel, bilimsel temelli antrenman programı. Haftalık güncellemelerle sürekli gelişim.",
  },
  {
    icon: Utensils,
    title: "Kişiye Özel Beslenme Programı",
    desc: "Makro ve mikro besin dengesini gözeten, lezzetli ve sürdürülebilir beslenme planı.",
  },
  {
    icon: TrendingUp,
    title: "Kilo Alma Programı",
    desc: "Kaliteli kas kütlesi kazanımı için kontrollü kalori fazlası ve özel antrenman protokolü.",
  },
  {
    icon: Flame,
    title: "Yağ Yakımı Programı",
    desc: "Kas kaybı olmadan maksimum yağ yakımı için metabolizma odaklı özel protokol.",
  },
  {
    icon: Zap,
    title: "Atletik Performans Geliştirme",
    desc: "Spor performansını üst düzeye çıkarmak için periodizasyon, kuvvet ve kondisyon programları.",
  },
  {
    icon: MessageCircle,
    title: "7/24 WhatsApp Destek",
    desc: "Anlık sorularınız, form düzeltmeleri ve motivasyon için her an yanınızda.",
  },
  {
    icon: Heart,
    title: "Tip 1 Diyabetliler İçin Beslenme Koçluğu",
    desc: "İnsülin yönetimi, karbonhidrat sayımı ve spor sırasında güvenli kan şekeri dengesini koruma.",
  },
  {
    icon: Activity,
    title: "Tip 1 Diyabetliler İçin Kas Kütlesi Artırma",
    desc: "Kan şekeri stabilitesini koruyarak güvenli ve etkili kas kazanım protokolü.",
  },
  {
    icon: BarChart3,
    title: "Kan Şekeri Yönetimi ve Spor Planlaması",
    desc: "Egzersiz öncesi, sırası ve sonrasında kan şekeri optimizasyonu için kapsamlı planlama.",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="hizmetler" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A]" />

      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/30 to-transparent" />

      {/* Background glows */}
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none opacity-30"
        style={{ background: "radial-gradient(circle, rgba(225,6,0,0.06) 0%, transparent 70%)" }}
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
            <span className="section-tag">Hizmetler</span>
            <div className="w-8 h-[2px] bg-[#E10600]" style={{ boxShadow: "0 0 8px rgba(225,6,0,0.8)" }} />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none"
          >
            NELER SUNUYORUM?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-[#999999] mt-4 max-w-xl mx-auto"
          >
            Her danışanın hedefi, vücut yapısı ve sağlık durumu farklıdır. Sana özel çözümler sunuyorum.
          </motion.p>
        </div>

        {/* Service cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} inView={inView} />
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#E10600]/20 to-transparent" />
    </section>
  );
}

function ServiceCard({
  service,
  index,
  inView,
}: {
  service: (typeof services)[0];
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.1 + index * 0.07, duration: 0.6 }}
      className="group relative glass-card rounded-sm p-6 hover-lift cursor-default overflow-hidden"
      style={{ transition: "all 0.4s ease" }}
    >
      {/* Hover background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(225,6,0,0.08) 0%, transparent 60%)" }}
      />

      {/* Red top border on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] bg-[#E10600] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ boxShadow: "0 0 10px rgba(225,6,0,0.8)" }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-sm bg-[#1A1A1A] border border-white/5 flex items-center justify-center mb-4 group-hover:border-[#E10600]/30 group-hover:bg-[#E10600]/5 transition-all duration-400"
        style={{ transition: "all 0.4s ease" }}
      >
        <service.icon
          size={20}
          className="text-[#999999] group-hover:text-[#E10600] transition-colors duration-300"
        />
      </div>

      {/* Title */}
      <h3
        className="text-lg text-white mb-2 group-hover:text-[#E10600] transition-colors duration-300 leading-tight"
        style={{ fontFamily: "'Oswald', sans-serif", fontWeight: 500, letterSpacing: "0.03em" }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-[#999999] text-sm leading-relaxed">
        {service.desc}
      </p>

      {/* Bottom arrow */}
      <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-4 h-[1px] bg-[#E10600]" />
        <span className="text-[10px] text-[#E10600] tracking-widest uppercase">Detay</span>
      </div>
    </motion.div>
  );
}
